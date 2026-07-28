import express from  'express';
import {registerUser, loginUser} from '../controllers/userController.js';
import querystring from 'querystring';

const router = express.Router();

const normalizeRequestBody = (req, res, next) => {
	const tryParse = (value) => {
		if (typeof value !== 'string') {
			return value;
		}

		let candidate = value.trim();

		if (!candidate) {
			return {};
		}

		if (candidate.startsWith('(') && candidate.endsWith(')')) {
			candidate = candidate.slice(1, -1).trim();
		}

		if (candidate.startsWith('{') && candidate.endsWith('}')) {
			try {
				return JSON.parse(candidate);
			} catch (jsonError) {
				// fall through
			}
		}

		try {
			return JSON.parse(candidate);
		} catch (jsonError) {
			const parsedBody = querystring.parse(candidate);
			return Object.keys(parsedBody).length > 0 ? parsedBody : {};
		}
	};

	const cleanEmbeddedPayload = (value) => {
		if (typeof value !== 'string') {
			return '';
		}

		return value
			.replace(/\\r\\n|\\n|\r\n|\r|\n/g, ' ')
			.replace(/\\"/g, '"')
			.replace(/\\\\/g, '\\')
			.trim();
	};

	const extractAuthFields = (value) => {
		if (typeof value !== 'string') {
			return null;
		}

		const normalizedValue = cleanEmbeddedPayload(value);
		const nameMatch = normalizedValue.match(/"name"\s*:\s*"([^"]*)"/i);
		const emailMatch = normalizedValue.match(/"email"\s*:\s*"([^"]*)"/i);
		const passwordMatch = normalizedValue.match(/"password"\s*:\s*"([^"]*)"/i);

		if (!nameMatch && !emailMatch && !passwordMatch) {
			return null;
		}

		return {
			name: nameMatch ? nameMatch[1] : undefined,
			email: emailMatch ? emailMatch[1] : undefined,
			password: passwordMatch ? passwordMatch[1] : undefined,
		};
	};

	if (req.body && typeof req.body === 'object') {
		const keys = Object.keys(req.body);

		if (keys.length === 1) {
			const onlyKey = keys[0];
			const onlyValue = req.body[onlyKey];
			const extractedFields = extractAuthFields(onlyKey) || extractAuthFields(onlyValue) || extractAuthFields(cleanEmbeddedPayload(onlyKey));

			if (extractedFields) {
				req.body = extractedFields;
				return next();
			}
		}

		return next();
	}

	if (typeof req.body !== 'string') {
		req.body = {};
		return next();
	}

	req.body = tryParse(req.body);
	return next();
};

router.use(normalizeRequestBody);

router.post('/register', registerUser);
router.post('/login', loginUser);

export default router;