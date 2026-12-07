/** Signed-out visitors go to /login. Login and error pages are public. */
export default defineNuxtRouteMiddleware((to) => {
  const { user } = useSession()
  const isPublic = to.path === '/login' || to.path.startsWith('/error') || to.meta.public
  if (!user.value && !isPublic) return navigateTo('/login')
})
