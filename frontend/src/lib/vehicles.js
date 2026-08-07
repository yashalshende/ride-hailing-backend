import autoImage from "../assets/vehicles/auto.svg";
import bikeImage from "../assets/vehicles/bike.svg";
import miniImage from "../assets/vehicles/mini.svg";
import premiumImage from "../assets/vehicles/premium.svg";
import sedanImage from "../assets/vehicles/sedan.svg";
import suvImage from "../assets/vehicles/suv.svg";
import { formatMoney } from "./format";

const BASE_FARE = 50;
const RATE_PER_KM = 12;
const RATE_PER_MINUTE = 2.5;

export const VEHICLE_OPTIONS = [
  {
    type: "BIKE",
    name: "Bike",
    description: "Fast and affordable for solo travel.",
    capacity: 1,
    etaMinutes: 3,
    fareMultiplier: 0.6,
    speedKmph: 28,
    recommended: "Quickest",
    startingPrice: "From INR 45",
    image: bikeImage,
  },
  {
    type: "AUTO",
    name: "Auto",
    description: "Best for short city rides.",
    capacity: 3,
    etaMinutes: 4,
    fareMultiplier: 0.8,
    speedKmph: 24,
    recommended: "City",
    startingPrice: "From INR 80",
    image: autoImage,
  },
  {
    type: "MINI",
    name: "Mini",
    description: "Budget-friendly compact car.",
    capacity: 4,
    etaMinutes: 5,
    fareMultiplier: 1,
    speedKmph: 30,
    recommended: "Popular",
    startingPrice: "From INR 120",
    image: miniImage,
  },
  {
    type: "SEDAN",
    name: "Sedan",
    description: "Comfortable daily ride.",
    capacity: 4,
    etaMinutes: 6,
    fareMultiplier: 1.25,
    speedKmph: 32,
    recommended: "Comfort",
    startingPrice: "From INR 160",
    image: sedanImage,
  },
  {
    type: "SUV",
    name: "SUV",
    description: "Spacious ride for groups.",
    capacity: 6,
    etaMinutes: 8,
    fareMultiplier: 1.6,
    speedKmph: 29,
    recommended: "Group",
    startingPrice: "From INR 240",
    image: suvImage,
  },
  {
    type: "PREMIUM",
    name: "Premium",
    description: "Luxury ride experience.",
    capacity: 4,
    etaMinutes: 10,
    fareMultiplier: 2.2,
    speedKmph: 35,
    recommended: "Luxury",
    startingPrice: "From INR 350",
    image: premiumImage,
  },
];

export function getVehicleOption(type) {
  return VEHICLE_OPTIONS.find((vehicle) => vehicle.type === type) || null;
}

export function getVehicleLabel(type) {
  return getVehicleOption(type)?.name || (type ? type.replaceAll("_", " ") : "-");
}

export function createRideEstimate(form) {
  const pickupLatitude = Number(form.pickupLatitude);
  const pickupLongitude = Number(form.pickupLongitude);
  const dropLatitude = Number(form.dropLatitude);
  const dropLongitude = Number(form.dropLongitude);
  const vehicle = getVehicleOption(form.vehicleType);

  const coordinatesValid = [pickupLatitude, pickupLongitude, dropLatitude, dropLongitude].every((value) =>
    Number.isFinite(value),
  );

  if (!coordinatesValid || !vehicle) {
    return {
      vehicleType: form.vehicleType,
      distanceKm: null,
      durationMinutes: null,
      price: null,
      distanceLabel: "Set route coordinates",
      durationLabel: "Set route coordinates",
      priceLabel: "Select a vehicle",
    };
  }

  const distanceKm = roundToTwo(
    haversineDistanceKm(pickupLatitude, pickupLongitude, dropLatitude, dropLongitude),
  );
  const durationMinutes = Math.max(3, Math.round((distanceKm / vehicle.speedKmph) * 60));
  const price = roundToTwo(
    (BASE_FARE + distanceKm * RATE_PER_KM + durationMinutes * RATE_PER_MINUTE) * vehicle.fareMultiplier,
  );

  return {
    vehicleType: form.vehicleType,
    distanceKm,
    durationMinutes,
    price,
    distanceLabel: `${distanceKm.toFixed(1)} km`,
    durationLabel: `${durationMinutes} min`,
    priceLabel: formatMoney(price, "Estimate unavailable"),
  };
}

function haversineDistanceKm(startLat, startLng, endLat, endLng) {
  const toRadians = (value) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const deltaLat = toRadians(endLat - startLat);
  const deltaLng = toRadians(endLng - startLng);
  const lat1 = toRadians(startLat);
  const lat2 = toRadians(endLat);

  const a =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

function roundToTwo(value) {
  return Math.round(value * 100) / 100;
}
