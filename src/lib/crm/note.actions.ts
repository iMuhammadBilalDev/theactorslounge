'use server'

import { clientConfig } from './client'
import { NotesApi } from 'pipedrive'

export interface CreateNoteCrmRequest {
	content: string
	dealId: number
	personId?: number
}

export const createNote = async (data: CreateNoteCrmRequest) => {
	const notesApi = new NotesApi(clientConfig)
	if (!notesApi || !data.content || !data.dealId) return false

	const noteRequest = {
		content: data.content,
		deal_id: data.dealId,
		person_id: data.personId,
	}

	try {
		const response = await notesApi.addNote({
			AddNoteRequest: noteRequest,
		})

		if (response.success && response.data) {
			return response.data.id
		} else {
			console.error('Failed to create note:', response)
			return false
		}
	} catch (error) {
		console.error('Error creating note in Pipedrive:', error)
		return false
	}
}
