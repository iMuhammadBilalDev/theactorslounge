const levels: Record<string, Record<string, string>> = {
	bristol: {
		'level-2A': 'level-2B',
		'level-2B': 'level-2A',
	},
	cambridge: {
		'level-2A': 'level-2B',
		'level-2B': 'level-2A',
		'level-3A': 'level-3B',
		'level-3B': 'level-3A',
	},
	canterbury: {
		'level-2A': 'level-2B',
		'level-2B': 'level-2A',
	},
	colchester: {
		'level-3A': 'level-3B',
		'level-3B': 'level-3A',
	},
	norwich: {
		'level-2A': 'level-2B',
		'level-2B': 'level-2A',
	}
}

export default levels;