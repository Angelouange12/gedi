import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  admin,
  anonClient,
  createTestUser,
  deleteTestUser,
  type TestUser,
} from "./helpers";

// Integration tests against the local Supabase database.
// They check that Row Level Security really isolates each user's profile.
describe("profiles table", () => {
  let alice: TestUser;
  let bob: TestUser;

  beforeAll(async () => {
    alice = await createTestUser("Alice Test");
    bob = await createTestUser("Bob Test");
  });

  afterAll(async () => {
    await deleteTestUser(alice);
    await deleteTestUser(bob);
  });

  it("creates a profile automatically when a user signs up", async () => {
    const { data, error } = await admin
      .from("profiles")
      .select("id, email, full_name, preferred_language")
      .eq("id", alice.id)
      .single();

    expect(error).toBeNull();
    expect(data).toMatchObject({
      id: alice.id,
      email: alice.email,
      full_name: "Alice Test",
      preferred_language: "fr",
    });
  });

  it("lets a user read only their own profile", async () => {
    const { data, error } = await alice.client.from("profiles").select("id");

    expect(error).toBeNull();
    expect(data).toEqual([{ id: alice.id }]);
  });

  it("returns nothing when a user asks for another user's profile by id", async () => {
    const { data, error } = await alice.client
      .from("profiles")
      .select("id")
      .eq("id", bob.id);

    expect(error).toBeNull();
    expect(data).toEqual([]);
  });

  it("blocks anonymous visitors from reading profiles", async () => {
    const { data, error } = await anonClient().from("profiles").select("id");

    expect(data ?? []).toEqual([]);
    expect(error?.code).toBe("42501"); // permission denied
  });

  it("lets a user update their own editable fields", async () => {
    const { data, error } = await alice.client
      .from("profiles")
      .update({ full_name: "Alice Updated", preferred_language: "en" })
      .eq("id", alice.id)
      .select("full_name, preferred_language");

    expect(error).toBeNull();
    expect(data).toEqual([
      { full_name: "Alice Updated", preferred_language: "en" },
    ]);
  });

  it("does not let a user modify another user's profile", async () => {
    const { data, error } = await alice.client
      .from("profiles")
      .update({ full_name: "Hacked" })
      .eq("id", bob.id)
      .select("id");

    expect(error).toBeNull();
    expect(data).toEqual([]);

    const { data: bobProfile } = await admin
      .from("profiles")
      .select("full_name")
      .eq("id", bob.id)
      .single();
    expect(bobProfile?.full_name).toBe("Bob Test");
  });

  it("does not let a user change protected columns such as email", async () => {
    const { error } = await alice.client
      .from("profiles")
      .update({ email: "spoofed@example.com" })
      .eq("id", alice.id);

    expect(error?.code).toBe("42501");
  });

  it("does not let a user insert or delete profiles directly", async () => {
    const insert = await alice.client
      .from("profiles")
      .insert({ id: crypto.randomUUID(), email: "fake@example.com" });
    expect(insert.error?.code).toBe("42501");

    const del = await alice.client.from("profiles").delete().eq("id", alice.id);
    expect(del.error?.code).toBe("42501");
  });

  it("rejects invalid values with database constraints", async () => {
    const { error } = await alice.client
      .from("profiles")
      .update({ preferred_language: "de" })
      .eq("id", alice.id);

    expect(error?.code).toBe("23514"); // check_violation
  });

  it("deletes the profile when the auth user is deleted", async () => {
    const temp = await createTestUser("Temporary");
    await deleteTestUser(temp);

    const { data } = await admin.from("profiles").select("id").eq("id", temp.id);
    expect(data).toEqual([]);
  });
});
