/**
 * @typedef {Object} CurrentServerUser
 * @property {string} id - The user's unique identifier.
 * @property {string} email - The user's email address.
 * @property {string} [name] - The user's name (optional).
 */

/**
 * Get current user.
 * @returns {Promise<CurrentServerUser>}
 */
export async function getCurrentUser() {
  // Get the current logged-in user
  const user = await stackServerApp.getUser()

  // If the user is not logged in, redirect them
  if (!user) {
    redirect("/sign-in")
    return
  }

  // Safe access (Option 2)
  const email = user?.email

  // Ensure email exists at runtime
  if (!email) {
    throw new Error("User email is missing")
  }

  /** @type {CurrentServerUser} */
  return {
    id: user.id,
    email,
    name: user.name ?? undefined,
  }
}