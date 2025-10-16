import React from 'react'

export const buildText = (text: string) => {
	return text?.split('\n').map((line, index) => {
		if (line) {
			return <p key={`line-${index}`}>{line}</p>
		}
	})
}
