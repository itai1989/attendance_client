import {useMutation, useQuery} from "@tanstack/react-query";
import {CheckIn, CheckOut, GetReport} from "./apiAT.js";

function useCheckIn() {
    const {isLoading: isCheckingIn, mutate: checkIn, isSuccess, isError, error, reset} = useMutation({
        mutationFn: CheckIn,
        onError: async (err) => {
            console.log("err", err);
        },
    });

    return {isCheckingIn, checkIn, isSuccess, isError, error, reset};
}

function useCheckOut() {
    const {isLoading: isCheckingOut, mutate: checkOut, isSuccess, isError, error, reset} = useMutation({
        mutationFn: CheckOut,
        onError: async (err) => {
            console.log("err", err);
        },
    });

    return {isCheckingOut, checkOut, isSuccess, isError, error, reset};
}

function useGetReport(tz, year, month, enabled) {
    const query = useQuery({
        queryKey: ['attendanceReport', tz, year, month],
        queryFn: () => GetReport(tz, year, month),
        enabled: enabled && !!tz && !!year && !!month,
        staleTime: 5 * 60 * 1000,
        gcTime: 5 * 60 * 1000,
        retry: (failureCount) => failureCount < 3,
    });
    return query;
}

export {useCheckIn, useCheckOut, useGetReport};
