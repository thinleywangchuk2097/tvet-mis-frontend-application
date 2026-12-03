import apiClient from "../../../axios";

class AddTrainerService {
  getAllTrainer(instituteId, token) {
    return apiClient
      .get(`/api/v1/trainer/get-all-trainer/${instituteId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => response)
      .catch((error) => error);
  }
  // { exists, message }: already registered in this institute, or active at another institute?
  checkTrainerConflict(
    { citizenId, workPermitNo, instituteId, excludeId },
    token,
  ) {
    return apiClient
      .get(`/api/v1/trainer/check-duplicate`, {
        params: { citizenId, workPermitNo, instituteId, excludeId },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  // { found, message, data }: the institute's own active trainer with this CID
  findInstituteTrainer(citizenId, instituteId, token) {
    return apiClient
      .get(`/api/v1/trainer/institute-trainer`, {
        params: { citizenId, instituteId },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  submitTrainer(data, token) {
    return apiClient
      .post(`/api/v1/trainer/submit`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => response)
      .catch((error) => error);
  }
  updateTrainer(data, token) {
    return apiClient
      .post(`/api/v1/trainer/update`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  deleteTrainer(trainerId, token) {
    return apiClient
      .post(
        `/api/v1/trainer/delete/${trainerId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  // Add Trainer page list: approved, in-review and rejected trainers with their status
  getInstituteTrainers(instituteId, token) {
    return apiClient
      .get(`/api/v1/trainer/institute-trainers/${instituteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  // Add Trainer workflow (service 2): one application for the reviewer
  getTrainerByApplicationNo(applicationNo, token) {
    return apiClient
      .get(`/api/v1/trainer/get-details/${applicationNo}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => response)
      .catch((error) => error);
  }

  // verify (56) / approve (57) / reject (58)
  verifyTrainer(data, token) {
    return apiClient
      .post(`/api/v1/trainer/verify`, data, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => response)
      .catch((error) => error);
  }
}

export default new AddTrainerService();
