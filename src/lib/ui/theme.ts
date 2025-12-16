/**
 * Neo-Brutalist Design Tokens
 * 
 * Defines the design system tokens for the platform template:
 * - Border widths (2-4px)
 * - Shadow offsets (hard, no blur)
 * - Spacing scale
 * - Typography scale
 * - Color tokens (light/dark)
 */

export const theme = {
	borders: {
		thin: '2px',
		medium: '3px',
		thick: '4px'
	},
	shadows: {
		sm: { x: 4, y: 4 },
		md: { x: 6, y: 6 },
		lg: { x: 8, y: 8 }
	},
	spacing: {
		xs: '4px',
		sm: '8px',
		md: '12px',
		lg: '16px',
		xl: '24px',
		'2xl': '32px',
		'3xl': '48px'
	},
	typography: {
		h1: { size: '32px', weight: '700', lineHeight: '1.2' },
		h2: { size: '24px', weight: '700', lineHeight: '1.3' },
		h3: { size: '20px', weight: '700', lineHeight: '1.4' },
		h4: { size: '18px', weight: '600', lineHeight: '1.4' },
		body: { size: '16px', weight: '400', lineHeight: '1.5' },
		small: { size: '14px', weight: '400', lineHeight: '1.5' }
	},
	radius: {
		sm: '4px',
		md: '6px',
		lg: '8px'
	}
} as const;

export type Theme = typeof theme;

