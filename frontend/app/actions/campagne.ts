'use server'
import { env } from "../config/env";
import type { Campagne } from "../types/interface";


export async function CampagneListes ():Promise<Campagne[]>{
    const response = await fetch(`${env.baseurl}/campagnes`, {
        method: "GET",
    });

  if (!response.ok) {
    throw new Error(
      `Erreur lors de la récupération des campagnes : ${response.status}`
    );
  }

  const resultat: Campagne[] = await response.json();

  return resultat;
    
}