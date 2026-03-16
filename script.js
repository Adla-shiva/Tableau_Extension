document.addEventListener("DOMContentLoaded", async function() {
    try {
        await tableau.extensions.initializeAsync();
        const dashboard = tableau.extensions.dashboardContent.dashboard;

        const wsSelect = document.getElementById("worksheetSelect");
        const fieldSelect = document.getElementById("fieldSelect");
        const filterUI = document.getElementById("filterUI");
        const status = document.getElementById("status");

        // Populate worksheet dropdown
        dashboard.worksheets.forEach(ws => {
            const option = document.createElement("option");
            option.value = ws.name;
            option.textContent = ws.name;
            wsSelect.appendChild(option);
        });

        let currentWorksheet;
        let currentFields;

        wsSelect.addEventListener("change", async () => {
            const wsName = wsSelect.value;
            currentWorksheet = dashboard.worksheets.find(ws => ws.name === wsName);
            if (!currentWorksheet) return;

            // Get columns for the worksheet
            const dataTable = await currentWorksheet.getSummaryDataAsync();
            currentFields = dataTable.columns.map(c => ({name: c.fieldName, type: c.dataType}));

            // Populate field dropdown
            fieldSelect.innerHTML = "";
            currentFields.forEach(f => {
                const opt = document.createElement("option");
                opt.value = f.name;
                opt.textContent = f.name + " (" + f.type + ")";
                fieldSelect.appendChild(opt);
            });

            renderFilterUI();
        });

        fieldSelect.addEventListener("change", renderFilterUI);

        function renderFilterUI() {
            filterUI.innerHTML = "";
            if (!currentFields || !currentWorksheet) return;

            const fieldName = fieldSelect.value;
            const field = currentFields.find(f => f.name === fieldName);
            if (!field) return;

            // Create UI based on field type
            if (field.type === "string") {
                const input = document.createElement("input");
                input.id = "stringFilter";
                input.placeholder = "Enter value to filter";
                filterUI.appendChild(input);
            } else if (field.type === "date") {
                const start = document.createElement("input");
                start.type = "date";
                start.id = "startDate";
                const end = document.createElement("input");
                end.type = "date";
                end.id = "endDate";
                filterUI.appendChild(document.createTextNode("From: "));
                filterUI.appendChild(start);
                filterUI.appendChild(document.createTextNode(" To: "));
                filterUI.appendChild(end);
            } else if (field.type === "float" || field.type === "int") {
                const min = document.createElement("input");
                min.type = "number";
                min.id = "minVal";
                min.placeholder = "Min";
                const max = document.createElement("input");
                max.type = "number";
                max.id = "maxVal";
                max.placeholder = "Max";
                filterUI.appendChild(document.createTextNode("Min: "));
                filterUI.appendChild(min);
                filterUI.appendChild(document.createTextNode(" Max: "));
                filterUI.appendChild(max);
            }
        }

        // Apply filter button
        document.getElementById("applyFilter").addEventListener("click", async () => {
            const fieldName = fieldSelect.value;
            const field = currentFields.find(f => f.name === fieldName);
            if (!field) return;

            try {
                if (field.type === "string") {
                    const value = document.getElementById("stringFilter").value;
                    await currentWorksheet.applyFilterAsync(fieldName, [value], tableau.FilterUpdateType.REPLACE);
                    status.textContent = `Applied string filter: ${value}`;
                } else if (field.type === "date") {
                    const start = document.getElementById("startDate").value;
                    const end = document.getElementById("endDate").value;
                    await currentWorksheet.applyFilterAsync(fieldName, {min: start, max: end}, tableau.FilterUpdateType.REPLACE);
                    status.textContent = `Applied date filter: ${start} → ${end}`;
                } else if (field.type === "float" || field.type === "int") {
                    const min = document.getElementById("minVal").value;
                    const max = document.getElementById("maxVal").value;
                    await currentWorksheet.applyFilterAsync(fieldName, {min: Number(min), max: Number(max)}, tableau.FilterUpdateType.REPLACE);
                    status.textContent = `Applied number filter: ${min} → ${max}`;
                }
            } catch (err) {
                console.error(err);
                status.textContent = "Error applying filter";
            }
        });

    } catch (err) {
        console.error("Initialization failed:", err);
    }
});