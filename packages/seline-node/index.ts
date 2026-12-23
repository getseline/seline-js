export type SelineOptions = {
	token: string;
	apiHost?: string | null;
};

type SelineVisitor =
	| {
			userId: string;
			ip?: string | null;
			userAgent?: string | null;
	  }
	| {
			userId?: string;
			ip: string | null | undefined;
			userAgent: string | null | undefined;
	  };

type SelineCustomEvent = SelineVisitor & {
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

	function track({ ip, userAgent, ...data }: SelineCustomEvent): Promise<void> {
		const headers: Record<string, string> = {};
		if (ip) headers["Seline-IP"] = ip;
		if (userAgent) headers["Seline-User-Agent"] = userAgent;
		return send(
			`${apiHost}/s/e`,
			{ token, visitorId: data.userId, ...data },
			headers,
		);
	}

	function setUser(data: SelineUserData): Promise<void> {
		return send(`${apiHost}/s/su`, {
			token,
			visitorId: data.userId,
			fields: { ...data.fields, userId: data.userId },
		});
	}

	async function send(
		url: string,
		data: Record<string, unknown>,
		headers: Record<string, string> = {},
	) {
		try {
			const response = await fetch(url, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					...headers,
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
