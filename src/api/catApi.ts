const FACTS = "https://catfact.ninja/facts?limit=6";
const PICS = "https://api.thecatapi.com/v1/images/search";

interface CatFactType {
    fact: string;
    length: number;
}

interface CatPicType {
    url: string;
}

export const getFacts = async (): Promise<CatFactType[] | undefined> => {
    try {
        const res = await fetch(FACTS);
        const apiData = await res.json();

        const { data } = apiData;
        console.log(data);

        return data as CatFactType[];
    } catch (err) {
        console.error(err);
    }
};

export const getPic = async (): Promise<string | undefined> => {
    try {
        const res = await fetch(PICS);
        const apiData = await res.json();

        const { url } = apiData[0] as CatPicType;
        console.log(url);

        return url;
    } catch (err) {
        console.error(err);
    }
};
