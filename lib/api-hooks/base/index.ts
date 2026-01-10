import { useEffect } from "react";

import { QueryKey, useMutation, useQuery } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import { pathOr, set } from "ramda";

import { useAppContext } from "@/lib/app-context";

import {
  MutationArgs,
  QueryArgs,
  QueryErrorResponse,
  QueryResponse,
} from "./types";

export const useAppQuery = <TQueryData, TSelectData = TQueryData>(
  args: QueryArgs<TQueryData, TSelectData>
) => {
  const {
    queryFn,
    queryKey,
    select,
    showLoading = true, // Default to true if not specified
    options,
    refetchInterval,
    enabled = true,
  } = args;

  const { dispatch } = useAppContext();

  const { isLoading, ...query } = useQuery<
    AxiosResponse<QueryResponse<TQueryData>>,
    AxiosError<QueryErrorResponse>,
    TSelectData,
    QueryKey
  >({
    ...options,
    retry: false,
    queryKey,
    queryFn: async (params) => {
      if (showLoading) {
        dispatch({ type: "SET_LOADING", payload: true });
      }
      const response = await queryFn(params);
      if (showLoading) {
        setTimeout(() => {
          dispatch({ type: "SET_LOADING", payload: false });
        }, 500);
      }
      return response;
    },
    select: (data) => {
      const formattedData = pathOr(null, ["data"], data) as TSelectData;
      if (select) {
        return select(data.data);
      }
      return formattedData;
    },
    refetchInterval,
    enabled,
    staleTime: 10,
  });

  return { isLoading, ...query };
};

export const useAppMutation = <TData, TVariables>(
  args: MutationArgs<TData, TVariables>
) => {
  const {
    onError,
    onMutate,
    onSettled,
    onSuccess,
    mutationFn,
    options,
    showLoading = true, // Default to true if not specified
  } = args;

  const { dispatch } = useAppContext();

  return useMutation({
    ...options,
    mutationFn,
    onSuccess: (data, variables) => {
      if (onSuccess) {
        onSuccess(data.data, variables);
      }
    },

    onMutate: (variables) => {
      if (showLoading) {
        dispatch({ type: "SET_LOADING", payload: true });
      }
      if (onMutate) {
        onMutate(variables);
      }
    },

    onError: (error, variables) => {
      if (onError) {
        onError(error, variables);
      }
    },

    onSettled: (data, error) => {
      if (showLoading) {
        setTimeout(() => {
          dispatch({ type: "SET_LOADING", payload: false });
        }, 500);
      }
      if (onSettled) {
        onSettled(data?.data, error);
      }
    },
  });
};
