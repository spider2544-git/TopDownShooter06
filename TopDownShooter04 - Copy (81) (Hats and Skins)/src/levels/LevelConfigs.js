// Level configuration system
// Defines colors and settings for each level/mission type

class LevelConfigs {
	static configs = {
		extraction: {
			name: 'Extraction',
			bg: '#0e0e12',          // Current dark grey (keep as-is)
			lineThin: '#151826',
			lineThick: '#202431',
			wallColor: '#1b1f2e',
			boundary: 11000
		},
		test: {
			name: 'Test Level',
			bg: '#0d0f1c',          // Dark grey with more apparent blue
			lineThin: '#14182f',
			lineThick: '#1e2540',
			wallColor: '#1a1f3a',
			boundary: 11000
		},
		payload: {
			name: 'Payload Escort',
			bg: '#16110c',          // Dark color with more apparent brown
			lineThin: '#1f1910',
			lineThick: '#2a2318',
			wallColor: '#261e17',
			boundary: 11000
		}
	};

	static get(levelType) {
		return this.configs[levelType] || this.configs.extraction;
	}

	static exists(levelType) {
		return !!this.configs[levelType];
	}
}

// Export for both browser and Node.js
if (typeof module !== 'undefined' && module.exports) {
	module.exports = LevelConfigs;
} else {
	window.LevelConfigs = LevelConfigs;
}

