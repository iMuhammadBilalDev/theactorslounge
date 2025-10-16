export class PersonFields {
	static customFields = {
		contactType: '378ac19fcaffbabf71b1a9f4ef1bd00f737e99c8',
		address: '8b974532f48e7bd40529610b1b15c5a03fd65ebe',
		postcode: '417a0d82701997d3aaac0e6915556fb16ead51e8',
		classLocation: '3a68952ccc9b26f0d678643f0ed4d28909892547',
		classLevel: '8a01f7b424698bfcaedafe68cfb1fa8f6f2302c3',
		availability: 'bb319a088663d55acc8e0c4de4273ae4697aed31',
		status: 'b0a52c26df599f8811edf953ee8408d09f5313b2',
		gender: '5e87384164facb954a8ebe4e6e4c39ae407cf179',
		genderInfo: '166a141d653c733cea90f94d273aaf463e1261e0',
		dateOfBirth: '663b7e74d8051c2c06cdcb7d75f015c53e6fa862',
		dateJoined: 'd025e5b996c87099eb4d1c1f1982df376047f2b9',
		level: 'f7361abfb13e65a0b551171f6c3b28cddfa927f0',
		group: '30fdf7267c7a9be71ac0fd741129af9598630b80',
		spotlightUrl: '2453d45800ea2172fa8fb30659a7510b09a8dcc4',
		spotlightStatus: '649979dbee2d32e0986613e59fadbfe1d00fa25e',
		experienceInfo: 'd176ad45e136e4fa45a95f1621945922b078e3f0',
		teacherType: '3274107278c5345e19251c099d4c65476b42612a',
		specialisms: '19a993d7249cd8aa6ee41c5c37359158a4b52431',
		english: '080a4f243613a3bb105e17206e5787d5168cfe17',
		disabilities: '2051145804aca1596fde0dc25f80249094a898a1',
		accessibility: '1efdee530ed93981a3c57437657bb06db8609fc2',
		addedInfo: 'e7ab85aba95dc1b3fc5cd1dcb5294f56dd8abcdb',
		joinReasons: 'fa8d9a9469e29746cdc668807549f280bd5f1a34',
		instagram: '39c475350cc69c457a9963595cb6665f048da836',
		facebook: '59e9a5353454f0dca0899ffcbf1f38a1f129764f',
		linkedIn: 'c751d76521c59e0ac5dc55a2437fb5fb967e8b62',
		x: 'fa965b869da65c2c189640206b577bd0bcd6b06c',
		actingExperience: 'd006613d104d06ba9a025563d99aa79e20db5199',
		teachingExperience: '78855fc32b596102a9cdcd1219e3980ec4927bb9',
		coverMessage: 'dc5f1ae19df514b593e32c8502b1fc1233776dd8',
		teacherSpotlightUrl: '55cb459d4c66e933e8bac3911be178d0e3080d45',
		newsletter: 'd1cd73966fa606043eccc3b14e2ba36c4f46f40a',
	}

	static fields = this.customFields

	static getFieldApiKey = (
		key: keyof typeof PersonFields.customFields,
	): string | null => {
		if (key && this.customFields[key]) {
			return this.customFields[key]
		}
		return null
	}

	static getClassLevel(person: any): number | null {
		if (!person) return null

		if (person[PersonFields.fields.level]) {
			switch (person[PersonFields.fields.level]) {
				case '20':
					return 1
				case '21':
					return 2
				case '22':
					return 3
				case '324':
					return 4
			}
		}

		if (person[PersonFields.fields.classLevel]) {
			switch (person[PersonFields.fields.classLevel]) {
				case '298':
					return 1
				case '299':
					return 2
				case '300':
					return 3
			}
		}

		return null
	}

	static classLocations = [
		{
			id: 118,
			label: 'Bristol',
		},
		{
			id: 24,
			label: 'Cambridge',
		},
		{
			id: 25,
			label: 'Canterbury',
		},
		{
			id: 26,
			label: 'Colchester',
		},
		{
			id: 27,
			label: 'Eastbourne',
		},
		{
			id: 28,
			label: 'Norwich',
		},
		{
			id: 119,
			label: 'Stratford-upon-Avon',
		},
		{
			id: 210,
			label: 'Oxford',
		},
		{
			id: 211,
			label: 'Reading',
		},
		{
			id: 212,
			label: 'Northampton',
		},
		{
			id: 318,
			label: 'Cardiff',
		},
		{
			id: 319,
			label: 'Southampton',
		},
		{
			id: 320,
			label: 'Birmingham',
		},
	]

	static gender = [
		{
			id: 47,
			label: 'Male',
		},
		{
			id: 48,
			label: 'Female',
		},
		{
			id: 96,
			label: 'Other',
		},
	]

	static english = [
		{
			id: 73,
			label: 'Yes',
		},
		{
			id: 74,
			label: 'No',
		},
	]
}
