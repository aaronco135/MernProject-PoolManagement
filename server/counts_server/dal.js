const jf = require('jsonfile');

const filePath = './file.json';

const get_all_jf = async () => {
    try {
        const data = await jf.readFile(filePath);
        return data;
    } catch (err) {
        console.error("Error reading the JSON file:", err);
        throw err;
    }
};

const save_to_jf = async (newData) => {
    try {
        let oldData = [];
        try {
            oldData = await get_all_jf();
            // Assurez-vous que oldData est un tableau
            if (!Array.isArray(oldData)) {
                throw new Error('Data in JSON file is not an array');
            }
        } catch (err) {
            // Si le fichier est vide ou invalide, utilisez un tableau vide
            oldData = [];
        }

        // Ajouter les nouvelles données au tableau existant
        oldData.push(newData);

        await jf.writeFile(filePath, oldData, { spaces: 2 });
        console.log("Data successfully written to the JSON file");
    } catch (err) {
        console.error("Error writing to the JSON file:", err);
        throw err;
    }
};

const update_jf = async (email, newDue) => {
    try {
        const data = await get_all_jf();
        const itemToUp = data.find(item => item.email === email);
        if (itemToUp) {
            itemToUp.due = newDue;
            await jf.writeFile(filePath, data, { spaces: 2 });
            console.log("Data successfully updated in the JSON file");
        } else {
            console.log("Item not found for update");
        }
    } catch (err) {
        console.error("Error updating the JSON file:", err);
        throw err;
    }
};

const delete_from_jf = async (email) => {
    try {
        const data = await get_all_jf();
        const newFilteredData = data.filter(item => item.email !== email);
        await jf.writeFile(filePath, newFilteredData, { spaces: 2 });
        console.log("Data successfully deleted from the JSON file");
    } catch (err) {
        console.error("Error deleting from the JSON file:", err);
        throw err;
    }
};

module.exports = { get_all_jf, save_to_jf, delete_from_jf, update_jf };
