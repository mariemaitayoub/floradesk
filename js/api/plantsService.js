export async function getdata() {
    try {
        const resp = await fetch("./data/plants.json");
        const data = await resp.json();
        return data.plants;
    }
    catch (error) {
        console.log("error", error);
    }
}

