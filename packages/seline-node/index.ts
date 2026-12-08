export type SelineOptions = {
	token: string;
	apiHost?: string | null;
};

type SelineCustomEvent = {
	userId: string;
	name: string;
	data?: Record<string, unknown> | null;
};

type SelineUserData = {
	userId: string;
	fields: Record<string, unknown>;
};

export function Seline(options: SelineOptions) {
	const token = options.token;
	const apiHost = options.apiHost ?? "https://api.seline.com";

	function track(data: SelineCustomEvent): Promise<void> {
		return send(`${apiHost}/s/e`, { token, visitorId: data.userId, ...data });
	}

	function setUser(data: SelineUserData): Promise<void> {
		return send(`${apiHost}/s/su`, {
			token,
			visitorId: data.userId,
			fields: { ...data.fields, userId: data.userId },
		});
	}

	async function send(url: string, data: Record<string, unknown>) {
		try {
			const response = await fetch(url, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});
			if (!response.ok) {
				console.error(`Seline: ${url} responded with ${response.status}`);
			}
		} catch (error) {
			console.error("Seline:", error);
		}
	}

	return {
		track,
		setUser,
	};
}
