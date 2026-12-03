class SaldoTidakCukupError extends Error {
    constructor(message) {
        super(message);
        this.name = "SaldoTidakCukupError";
    }
}

function prosesPenarikan(npm, kelas, saldo, nominalTarik) {
    const prefix = `[Kelas ${kelas} - NPM ${npm}]`;
    try {
        if (typeof saldo !== "number" ||
            typeof nominalTarik !== "number" ||
            nominalTarik <= 0) {
            throw new Error("Nominal penarikan harus berupa angka positif!");
        }
        if (nominalTarik > saldo) {
            throw new SaldoTidakCukupError("Saldo tidak mencukupi untuk penarikan!");
        }

        const sisaSaldo = saldo - nominalTarik;
        console.log(`${prefix} Penarikan Rp ${nominalTarik} berhasil! ` +
                    `Sisa saldo: Rp ${sisaSaldo}`);
    } catch (error) {
        if (error instanceof SaldoTidakCukupError) {
            console.log(`${prefix} [CUSTOM ERROR] ${error.name}: ${error.message}`);
        } else {
            console.log(`${prefix} [VALIDASI GAGAL] ` + error.message);
        }
    }
}

prosesPenarikan("3153", "A", 500000, 0);
prosesPenarikan("3153", "A", 500000, 750000);
prosesPenarikan("3153", "A", 500000, 200000);