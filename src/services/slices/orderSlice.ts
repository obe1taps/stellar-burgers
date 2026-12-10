import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getBurgerData } from '../../utils/burger-data';
import { TOrder } from '../../utils/types';

type TOrderState = {
  orderRequest: boolean;
  orderModalData: TOrder | null;
  orderByNumber: TOrder | null;
  orderByNumberRequest: boolean;
  error: string | null;
  detailRequestId: string | null;
  requestedNumber: number | null;
  detailError: string | null;
};

const initialState: TOrderState = {
  orderRequest: false,
  orderModalData: null,
  orderByNumber: null,
  orderByNumberRequest: false,
  error: null,
  detailRequestId: null,
  requestedNumber: null,
  detailError: null
};

export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (ingredients: string[]) =>
    (await getBurgerData()).createOrder(ingredients)
);

export const getOrderByNumber = createAsyncThunk(
  'order/getOrderByNumber',
  async (number: number) => (await getBurgerData()).getOrder(number)
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    clearOrderModalData: (state) => {
      state.orderModalData = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.orderRequest = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.orderModalData = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.orderRequest = false;
        state.error = action.error.message || 'Ошибка оформления заказа';
      })

      .addCase(getOrderByNumber.pending, (state, action) => {
        state.orderByNumberRequest = true;
        state.detailRequestId = action.meta.requestId;
        state.requestedNumber = action.meta.arg;
        state.orderByNumber = null;
        state.detailError = null;
      })
      .addCase(getOrderByNumber.fulfilled, (state, action) => {
        if (state.detailRequestId !== action.meta.requestId) return;
        state.orderByNumberRequest = false;
        state.orderByNumber = action.payload;
      })
      .addCase(getOrderByNumber.rejected, (state, action) => {
        if (state.detailRequestId !== action.meta.requestId) return;
        state.orderByNumberRequest = false;
        state.detailError = action.error.message || 'Ошибка загрузки заказа';
      });
  }
});

export const { clearOrderModalData } = orderSlice.actions;
export const orderReducer = orderSlice.reducer;
