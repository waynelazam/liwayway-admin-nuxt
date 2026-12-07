<script setup lang="ts">
definePageMeta({ layout: 'blank', public: true })
useHead({ title: 'Sign in | Liwayway' })

const { signIn } = useSession()
const toast = useToast()
const state = reactive({ email: 'testemail@test.com.ph', password: '', remember: true })
const show = ref(false)
const loading = ref(false)
const error = ref<string | null>(null)

function validate(s: typeof state) {
  const errors: { name: string, message: string }[] = []
  if (!/^\S+@\S+\.\S+$/.test(s.email)) errors.push({ name: 'email', message: 'Enter an email like name@company.com.' })
  if (s.password.length < 6) errors.push({ name: 'password', message: 'Password needs at least 6 characters.' })
  return errors
}

async function onSubmit() {
  error.value = null
  loading.value = true
  try {
    const u = await signIn(state.email, state.password)
    await navigateTo('/dashboard')
    toast.add({ title: `Welcome back, ${u.name.split(' ')[0]}`, description: 'You have 3 new notifications.', color: 'success', icon: 'i-lucide-circle-check' })
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[var(--app-dusk)] px-4 py-10">
    <!-- Signature: a low sun with rays rising behind the card -->
    <div class="sunburst absolute inset-0 [--sun-x:50%] [--sun-y:112%]" aria-hidden="true" />
    <div class="relative mb-8 flex flex-col items-center text-center text-white">
      <AppLogo :size="40" :text="false" />
      <p class="mt-5 max-w-md font-display text-3xl font-semibold tracking-tight sm:text-4xl">Good to see you again</p>
      <p class="mt-2 text-white/70">Your store, in one clear view.</p>
    </div>

    <UCard class="relative w-full max-w-md shadow-2xl" :ui="{ body: 'p-6 sm:p-8' }">
      <h1 class="font-display text-xl font-semibold text-highlighted">Sign in</h1>
      <p class="mt-1 text-sm text-muted">Use your work email to open the admin.</p>

      <UAlert v-if="error" class="mt-5" color="error" variant="subtle" icon="i-lucide-circle-x" title="Couldn’t sign you in" :description="error" />

      <UForm :state="state" :validate="validate" class="mt-6 space-y-5" @submit="onSubmit">
        <UFormField label="Email" name="email">
          <UInput v-model="state.email" type="email" autocomplete="email" icon="i-lucide-mail" size="lg" class="w-full" />
        </UFormField>
        <UFormField label="Password" name="password" help="Demo: any password with 6 or more characters works.">
          <template #hint><ULink to="#" class="text-sm font-medium text-primary" @click.prevent>Forgot password?</ULink></template>
          <UInput v-model="state.password" :type="show ? 'text' : 'password'" autocomplete="current-password" icon="i-lucide-lock" size="lg" class="w-full" :ui="{ trailing: 'pe-1' }">
            <template #trailing>
              <UButton color="neutral" variant="link" size="sm" :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'" :aria-label="show ? 'Hide password' : 'Show password'" @click="show = !show" />
            </template>
          </UInput>
        </UFormField>
        <UCheckbox v-model="state.remember" label="Keep me signed in on this device" />
        <UButton type="submit" size="lg" block :loading="loading" :label="loading ? 'Signing in' : 'Sign in'" />
      </UForm>

      <p class="mt-6 text-center text-sm text-muted">New to Liwayway? <ULink to="#" class="font-medium text-primary" @click.prevent>Request access</ULink></p>
    </UCard>
  </div>
</template>
