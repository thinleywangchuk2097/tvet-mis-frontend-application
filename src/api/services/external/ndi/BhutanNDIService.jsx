import apiClient from "../../../axios";

class BhutanNDIService {
  createProofRequest() {
    return apiClient
      .post(`/api/v1/public/auth/ndi/create-proof-request`)
      .then((response) => response)
      .catch((error) => error);
  }

  // poll the backend for the NATS auth result by threadId
  getNatsAuthResult(threadId) {
    return apiClient
      .get(`/api/v1/public/auth/ndi/nats-auth-result/${threadId}`, {})
      .then((response) => response)
      .catch((error) => error);
  }

  // deep-link auto-redirection: the wallet's one-time code and the pending thread id
  getRedirectResult(responseCode, threadId) {
    return apiClient
      .post(`/api/v1/public/auth/ndi/redirect-result`, { responseCode, threadId })
      .then((response) => response)
      .catch((error) => error);
  }
}

export default new BhutanNDIService();
