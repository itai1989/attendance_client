import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {CheckIn, CheckOut, GetReport} from "./apiAT.js";

function useCheckIn() {
    const queryClient = useQueryClient();

    const {isLoading: isCheckingIn, mutate: checkIn, isSuccess, isError, error, reset} = useMutation({
        mutationFn: CheckIn,
        onError: async (err) => {
            console.log("err", err);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['attendanceReport']});
        },
    });

    return {isCheckingIn, checkIn, isSuccess, isError, error, reset};
}

function useCheckOut() {
    const queryClient = useQueryClient();

    const {isLoading: isCheckingOut, mutate: checkOut, isSuccess, isError, error, reset} = useMutation({
        mutationFn: CheckOut,
        onError: async (err) => {
            console.log("err", err);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['attendanceReport']});
        },
    });

    return {isCheckingOut, checkOut, isSuccess, isError, error, reset};
}

function useGetReport(tz, year, month, enabled) {
    const query = useQuery({
        queryKey: ['attendanceReport', tz, year, month],
        queryFn: () => GetReport(tz, year, month),
        enabled: enabled && !!tz && !!year && !!month,
        staleTime: 0,
        gcTime: 5 * 60 * 1000,
        refetchOnMount: 'always',
        retry: (failureCount) => failureCount < 3,
    });
    return query;
}

export {useCheckIn, useCheckOut, useGetReport};
