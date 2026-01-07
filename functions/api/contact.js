/**
 * Contact Form API Handler
 * Path: /api/contact
 */
export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);

		// Handle API requests
		if (url.pathname.startsWith('/api/contact')) {
			if (request.method === 'POST') {
				return await handleContactSubmission(request);
			} else if (request.method === 'OPTIONS') {
				return handleOptions(request);
			} else {
				return new Response('Method Not Allowed', { status: 405 });
			}
		}

		// Fallback for non-API requests (though Static Assets should catch them first)
		return new Response('Not Found', { status: 404 });
	}
};

async function handleContactSubmission(request) {
	try {
		const data = await request.json();
		
		// TODO: Validate data (name, email, message)
		if (!data.name || !data.email || !data.message) {
			return new Response(JSON.stringify({ error: 'Missing fields' }), {
				status: 400,
				headers: { 'Content-Type': 'application/json' }
			});
		}

		// Log for verification
		console.log('Contact Form Submission:', data);

		// Mock Success (In future: Send email via SendGrid/MailChannels)
		return new Response(JSON.stringify({ success: true, message: 'Message received' }), {
			status: 200,
			headers: { 
				'Content-Type': 'application/json',
				'Access-Control-Allow-Origin': '*' 
			}
		});

	} catch (err) {
		return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
			status: 400,
			headers: { 'Content-Type': 'application/json' }
		});
	}
}

function handleOptions(request) {
	return new Response(null, {
		headers: {
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'POST, OPTIONS',
			'Access-Control-Allow-Headers': 'Content-Type',
		},
	});
}
