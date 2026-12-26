import * as serviceRepo from '../repositories/serviceRepository.js';

export const listServices = async (filters = {}) => {
  return await serviceRepo.getAllServices(filters);
};

export const getServiceDetails = async (id) => {
  return await serviceRepo.getServiceById(id);
};

export const createNewService = async (data) => {
  if (!data.title) {
    throw new Error('Service title is required');
  }
  return await serviceRepo.createService(data);
};

export const updateExistingService = async (id, data) => {
  if (!id) {
    throw new Error('Service ID is required');
  }
  return await serviceRepo.updateService(id, data);
};

export const removeService = async (id) => {
  return await serviceRepo.deleteService(id);
};
