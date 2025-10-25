exports.createDigitalId = async ({ touristId, name, kycId, itinerary, expireAt }) => {
  // In production: submit a transaction to your Hyperledger Fabric network with expiry metadata
  // For prototype: store a structured id string
  const bcId = `safarsecure-BCID-${touristId}-${Date.now()}`;
  console.log('Blockchain ID created (stub):', { bcId, touristId, expireAt, itinerary });
  // Optionally call Fabric SDK here
  return bcId;
};
