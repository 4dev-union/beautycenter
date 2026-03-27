import { model, Schema } from "mongoose";

const serviceSchema = new Schema(
  {
    user: {
      // Hizmeti ekleyen (salon sahibi / admin)
      type: Schema.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      // Örn: "Kalıcı Oje", "Lazer Epilasyon"
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      minLength: 10,
      maxLength: 500
    },

    category: {
      // Örn: nails, skin, hair, laser vs.
      type: String,
      required: true
    },

    coverImage: {
      type: String,
      required: true
    },

    images: {
      type: [String],
      default: []
    },

    price: {
      // Hizmet fiyatı
      type: Number,
      required: true
    },

    duration: {
      // dakika cinsinden (örn: 60 dk)
      type: Number,
      required: true
    },

    features: {
      // Örn: ["Steril ortam", "Profesyonel ürünler"]
      type: [String],
      default: []
    },

    rating: {
      // ortalama puan
      type: Number,
      default: 0
    },

    reviewCount: {
      type: Number,
      default: 0
    },

    isActive: {
      // hizmet aktif mi?
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export const Service = model("Service", serviceSchema);