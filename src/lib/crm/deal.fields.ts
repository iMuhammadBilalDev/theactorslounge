export class DealFields {
	static fields = {
		personId: 'person_id',
		level: '137a17a1efd13c47e6a1be87dac29d969030e1e4',
		group: '6f6a08514f9ad35a00430d860f3a9ae53a828a11',
		coreTutor: '076f65e9b8b8df4d01fc175e5462f3a88c58d932',
		season: 'b3305161a01e13a51ba56e0fefa58006606f20be',
		termYear: 'e5a30ad0b2b2808cbfa4e383934a12fca004815f',
		showcase: '40a58305451a0958896c00c4e98ad9b181a731e2',
		notCompleted: 'e7b339f546bc881cd724d1804c1754a8ff3411ea',
		paidSoFar: 'e49125d4ba57a5f8058302646b932cb1db9889c5',
		paidSoFarCurrency: 'e49125d4ba57a5f8058302646b932cb1db9889c5_currency',
		remainingBalance: '041f4e2a292bbd2122ebbf784b08f50d53d560b3',
		remainingBalanceCurrency: '041f4e2a292bbd2122ebbf784b08f50d53d560b3_currency',
		leadRating: '2aeca3d34835f03fcef95856af5a7ec1051bb203',
		hearAboutUs: 'baa57a34bef2c537cf9719c2165bd88b101b67af',
		hearAboutUsOther: '886912211abcee4333fcf4e8e19f39aafcba3ad6',
		comments: '16af1f5cedb65846079ad3026e7388001f53ebed',
		checkoutStatus: '4ff606f987ba3a264e08488e532fabd9922e89cd',
		beginner: '979ff1db13b1c62d29ed1bef0d2231bb68b744cc',
		deposit: 'bf3202a314a061ac0448c40ed1ec87290cb74bd2',
		instalments: 'aa2f70be19bd4657b437f50d7713474e5d464f8a',
		instalmentPaymentReceived: '124bffe77401c7a905f84c124786a28d372c4d88',
		instalmentSecond: 'e2935bbf6f78d6b477092afdfcfe80275602079d',
		instalmentThird: 'c6b225116dd80a9d5e87e176c5e93db799a0ea20',
		interestForm: '9058733e7dc058dce26c261f88b4c287a5905cd4',
		tutorApplicationForm: 'ecbde40237d644d83a96294eaaf605137b8c2e37',
	}

	static getFieldApiKey = (
		key: keyof typeof DealFields.fields,
	): string | null => {
		if (key && this.fields[key]) {
			return this.fields[key]
		}
		return null
	}
}
