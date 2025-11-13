import { Pokemon } from "@/app/lib/database";

export const pokemonsService = {
  getAll: async (): Promise<Pokemon[]> => {
    const res = await fetch("/api/pokemon");
    if (!res.ok) throw new Error("Error al obtener los pokemones");
    return res.json();
  },
  
  getById: async (id:number): Promise<Pokemon> => {
  	const res = await fetch(`/api/pokemon/${id}`,{
  		method: "GET",
  	});
  	if (!res.ok) {
      const errorBody = await res.json().catch(() => ({}));
      throw new Error(errorBody.error || "Error al buscar pokemon en favoritos");
    }
    return res.json();
  },
  
	create: async (pokemon: {
    	name: string;
    	url: string;
  	}): Promise<Pokemon> => {
    const res = await fetch("/api/pokemon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokemon),
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || "Error al agregar pokemon");
    }
    return res.json();
  },

  delete: async (id: number): Promise<void> => {
    const res = await fetch(`/api/pokemon/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar el pokemon de favoritos");
  },
};
