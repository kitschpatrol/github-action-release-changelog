import { eslintConfig } from '@kitschpatrol/eslint-config'

export default eslintConfig({
	ignores: ['test/fixtures/**'],
	ts: {
		overrides: {
			// Keep the process runner selected for this action.
			'depend/ban-dependencies': ['error', { allowed: ['execa'] }],
		},
	},
})
