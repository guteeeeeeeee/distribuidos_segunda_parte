"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { pokemonsService } from "@/app/services/pokemons.service";

export function usePokemons() {
  return useQuery({
    queryKey: ["pokemon"],
    queryFn: pokemonsService.getAll,
  });
}

export function useGetPokemon(){
	const queryClient = useQueryClient();
	
	return useMutation({
		mutationFn: pokemonsService.getById,
		onSuccess: () => {
			queryClient.invalidateQueries({queryKey: ["pokemon"]});
		},
	})
}

export function useCreatePokemon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pokemonsService.create,
    onSuccess: () => {
      // Invalida la cache para refrescar la lista
      queryClient.invalidateQueries({ queryKey: ["pokemon"] });
    },
  });
}

export function useDeletePokemon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pokemonsService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pokemon"] });
    },
  });
}
