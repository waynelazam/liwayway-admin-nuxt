export default defineAppConfig({
  ui: {
    colors: {
      primary: 'azure', // switched at runtime by useAccent()
      neutral: 'stone',
      warning: 'amber',
    },
    card: { slots: { root: 'rounded-xl' } },
  },
})
