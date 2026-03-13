export function favouritesReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_FAVOURITE": {
      const exists = state.favourites.some((p) => p.id === action.payload.id);
      const updated = exists
        ? state.favourites.filter((p) => p.id !== action.payload.id)
        : [...state.favourites, action.payload];

      localStorage.setItem("favourites", JSON.stringify(updated));

      return { ...state, favourites: updated };
    }
    default:
      return state;
  }
}