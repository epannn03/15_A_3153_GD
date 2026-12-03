function kirimDataServer(npm, kelas, isSuccess) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isSuccess) {
                resolve(`[Kelas ${kelas} - ${npm}] Data berhasil dikirim ke server!`);
            } else {
                reject(new Error("Koneksi jaringan terputus!"));
            }
        }, 500);
    });
}

async function prosesSinkronisasi(npm, kelas, isSuccess) {
    const prefix = `[Kelas ${kelas} - ${npm}]`;
    try {
        const hasil = await kirimDataServer(npm, kelas, isSuccess);
        console.log(hasil);
    } catch (error) {
        console.log(`${prefix} Log Developer: ` + error.message);
        throw error;g
    } finally {
        console.log(`${prefix} [FINALLY] Menutup koneksi soket dan merilis memori...`);
    }
}

async function jalankanAplikasi() {
    const npm = "3153";
    const kelas = "A";

    try {
        await prosesSinkronisasi(npm, kelas, false);
    } catch (error) {
        console.log(`[Kelas ${kelas} - ${npm}] Global Handler menangkap re-throw: ` +
                    error.message);
    }

    await prosesSinkronisasi(npm, kelas, true);
}

jalankanAplikasi();