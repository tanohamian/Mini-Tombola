import { env } from "../config/env";
import type{ Participant } from "../types/interface";

export async function ParticiperCampagne(dto:Participant,campgneId:string){
    const response = await fetch(`${env.baseurl}/campagnes/${campgneId}/participations`,{
        method:"POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(dto),
    })

    if (!response.ok) {
        const erreur = await response.json();
        throw new Error(erreur.message || "Erreur lors de la participation");
    }
    const resulat = await response.json()
    console.log('resulat : ', resulat)
    return resulat
}