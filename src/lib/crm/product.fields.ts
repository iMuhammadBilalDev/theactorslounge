export class ProductFields {
	static fields = {
		location: '5d375d0b354b99012acfcafbd71387ef4287743b',
		season: '5b124542d31d7041bea13fd20c68fd514f24006f',
		level: 'fc1726cd785f5bb66d9a1ff081be4b01c239e3f6',
		startDate: '6a45775f5f815e4d32427c3b67f9697140ce7044',
		remainingBalanceDueDate: '4b1f40a271dd51f0ecc5076663ccf6fdf9f91d6d',
		maxStudents: '46d704776758ef97992df8687c5b41ac246a5e82',
		booked: 'bdcc18b768db11d71e95b63202fa40ffd1713c32',
		closed: '0212df3a9e04019e9282de38209a886eb351bc13',
		depositsUntil: '9513c45bcb3f2f32db128647a42630de80f52c57',
		deposit: '0e9f4b1c9bf17a6a113dcb080d2dff6467bede30',
		depositCurrency: '0e9f4b1c9bf17a6a113dcb080d2dff6467bede30_currency',
		remainingBalance: '9bbe35c19abd9543c87ec0e97779a9132e312d7e',
		instalment: 'd9c270690f58f36604500cdfbdf26cdc8287e4c2',
	}

	static getFieldApiKey = (
		key: keyof typeof ProductFields.fields,
	): string | null => {
		if (key && this.fields[key]) {
			return this.fields[key]
		}
		return null
	}
}
