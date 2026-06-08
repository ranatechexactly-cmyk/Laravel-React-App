import { useEffect, useState } from "react";
import api from "../services/api";
import "./css/CsvButtonShow.css";

export default function CsvButtonShow() {
    const [showButton, setShowButton] = useState(false);

    const isAdminCheck = async () => {
        try {
            const response = await api.get("/is-admin");
            setShowButton(response.data?.is_admin === true);
        } catch (error) {
            console.error(error);
            setShowButton(false);
        }
    };

    const exportCsv = async () => {
        try {
            const response = await api.get("/export-csv", {
                responseType: "blob",
            });
            const blob = new Blob([response.data], { type: "text/csv;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "users.csv";
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 0);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        isAdminCheck();
    }, []);

    if (!showButton) return null;

    return (
        <button
            type="button"
            className="csv-download-btn"
            onClick={exportCsv}
        >
            Download CSV
        </button>
    );
}