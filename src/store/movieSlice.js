import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  movies: [],
  imageUrl : ""
}

export const movieSlice = createSlice({
  name: 'movie',
  initialState,
  reducers: {
    setMovies: (state, action) => {
      state.movies = action.payload
    },

    setImageUrl: (state, action) =>{
        state.imageUrl = action.payload
    },
  },
})

export const { setMovies,setImageUrl } = movieSlice.actions
export default movieSlice.reducer
