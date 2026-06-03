import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  companyName: "PhoneTexnik",
  shipName: "ImportPhone",
  captain: "Captain Nibbly",
  shipStatus: "Waiting for a questionable mission",
  selectedDeliveryId: 1,
  completedCount: 0,
  deliveries: [
    {
      id: 1,
      planet: "Iphone12",
      packageName: "Iphone12",
      receiver: "Green",
      status: "BY",
    },
    {
      id: 2,
      planet: "Samsung",
      packageName: "Fold5",
      status: "New",
    },
    {
      id: 3,
      planet: "POKO",
      packageName: "X3pro"
      status: "sail",
    },
   
  ],
};

const deliverySlice = createSlice({
  name: "delivery",
  initialState,
  reducers: {
    selectDelivery: (state, action) => {
      state.selectedDeliveryId = action.payload;
    },
    markAsDelivered: (state, action) => {
      const delivery = state.deliveries.find(
        (item) => item.id === action.payload
      );

      if (delivery && delivery.status !== "Delivered") {
        delivery.status = "Delivered";
        state.completedCount += 1;
        state.shipStatus = `Package delivered to ${delivery.planet}. Somehow, nobody exploded.`;
      }
    },
    launchShip: (state) => {
      state.shipStatus = "Ship launched. Seatbelts are optional but screaming is not.";
    },
    cancelMission: (state) => {
      state.shipStatus = "Mission cancelled. The crew voted for snacks instead.";
    },
    resetDeliveries: (state) => {
      state.deliveries = initialState.deliveries;
      state.selectedDeliveryId = initialState.selectedDeliveryId;
      state.completedCount = 0;
      state.shipStatus = initialState.shipStatus;
    },
  },
});

export const {
  selectDelivery,
  markAsDelivered,
  launchShip,
  cancelMission,
  resetDeliveries,
} = deliverySlice.actions;

export default deliverySlice.reducer;