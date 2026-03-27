import { Service } from "../model/gigModel.js";

const buildFilters = (query) => {
  const filters = {};

  if (query.category) filters.category = query.category;
  if (query.userId) filters.user = query.userId;
  if (query.isActive) filters.isActive = query.isActive === "true";

  if (query.min || query.max) {
    filters.price = {};

    if (query.min) filters.price.$gte = Number(query.min);
    if (query.max) filters.price.$lte = Number(query.max);
  }

  if (query.search) {
    filters.title = { $regex: query.search, $options: "i" };
  }

  return filters;
};

export const getAllServices = async (req, res) => {
  try {
    const filters = buildFilters(req.query);

    const services = await Service.find(filters).populate("user", "username photo");

    if (services.length === 0) {
      return res.status(404).send({
        success: false,
        message: "Aradığınız kriterlere uygun hizmet bulunamadı.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Hizmet verileri alındı.",
      results: services.length,
      data: services,
    });
  } catch (err) {
    return res.status(500).send({
      success: false,
      error: err.message,
    });
  }
};

export const createService = async (req, res) => {
  try {
    const savedService = await Service.create({
      ...req.body,
      user: req.userId,
    });

    res.status(201).send({
      success: true,
      message: "Hizmet başarıyla oluşturuldu.",
      data: savedService,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).send({
      success: false,
      error: err.message,
    });
  }
};

export const getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate("user");

    if (!service) {
      return res.status(404).send({
        success: false,
        message: "Aradığınız hizmet bulunamadı.",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Hizmet verisi alındı.",
      data: service,
    });
  } catch (err) {
    return res.status(500).send({
      success: false,
      error: err.message,
    });
  }
};