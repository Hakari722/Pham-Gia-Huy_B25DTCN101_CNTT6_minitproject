    let users = [
        {
            id: 1,
            fullName: "Nguyễn Văn A",
            email: "nguyenvana@gmail.com",
            password: "123456",
            phone: "0987654321",
            gender: true,
            status: true,
        }
    ];

    let categories = [
        { 
            id: 1, 
            name: "Tiền đi học ", 
            imageUrl: "đường dẫn ảnh", 
            status: true 
        },
        { 
            id: 2, 
            name: "Tiền đi chơi", 
            imageUrl: "đường dẫn ảnh", 
            status: true 
        },
        { 
            id: 3, 
            name: "Tiền xăng xe", 
            imageUrl: "đường dẫn ảnh", 
            status: true 
        },
        { 
            id: 4, 
            name: "Tiền đi cà phê", 
            imageUrl: "đường dẫn ảnh", 
            status: true 
        },
        {
            id: 5, 
            name: "Tiền cho con", 
            imageUrl: "đường dẫn ảnh", 
            status: true 
        },
        {
            id: 6, 
            name: "Tiền ăn", 
            imageUrl: "đường dẫn ảnh", 
            status: true 
        }
    ];

    let monthlyCategories = [
        {
            id: 1,
            month: "2025-09",
            userId: 1,
            total: 22222,
            categories: [
                { 
                    id: 1, 
                    categoryId: 1, 
                    budget: 300000 
                },
                { 
                    id: 2, 
                    categoryId: 2, 
                    budget: 500000 
                }
            ]
        }
    ];

    let transactions = [
        {
            id: 1,
            userId: 1,
            createdDate: "2025-10",
            total: 150000,
            description: "Tiền đi chơi",
            categoryId: 1,
            monthlyCategoryId: 1
        }
    ];

    let deleteCategoryId = null;
    let editCategoryId = null;
    let currentUser = null;

    function initDatabase() {
        if (!localStorage.getItem("users")) {
            localStorage.setItem("users", JSON.stringify(users));
            localStorage.setItem("categories", JSON.stringify(categories));
            localStorage.setItem("monthlyCategories", JSON.stringify([]));
            localStorage.setItem("transactions", JSON.stringify([]));
        }
    }


    function getSelectedMonth() {
        return document.querySelector("input[type='month']").value;
    }

    function formatMoney(number) {
        return number.toLocaleString("vi-VN") + " VND";
    }

    function showTab(tabId, element) {
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        document.getElementById(tabId).classList.add('active');
        element.classList.add('active');
    }


    function loadCurrentUser() {
        let usersList = JSON.parse(localStorage.getItem("users")) || [];
        let currentUserId = localStorage.getItem("currentUserId");
        return usersList.find(user => user.id == currentUserId);
    }

    function logout() {
        localStorage.removeItem("currentUserId");
        window.location.href = "dangnhap.html";
    }

    function handleLogout() {
        document.getElementById("logoutModal").classList.add("show");
    }

    function confirmLogout() {
        localStorage.removeItem("currentUserId");
        window.location.replace("dangnhap.html");
    }

    function closeModal() {
        document.getElementById("logoutModal").classList.remove("show");
    }


    function addBudget() {
        let inputBudget = document.getElementById("budget");
        let budgetValue = Number(inputBudget.value);
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));

        if (!budgetValue || budgetValue <= 0) {
            alert("Vui lòng nhập số tiền hợp lệ!");
            return;
        }

        let monthlyCategoriesData = JSON.parse(localStorage.getItem("monthlyCategories")) || [];
        let record = monthlyCategoriesData.find(item => item.userId == userId && item.month == month);

        if (record) {
            record.total = budgetValue;
        } else {
            monthlyCategoriesData.push({
                id: Date.now(),
                userId: userId,
                month: month,
                total: budgetValue,
                categories: []
            });
        }

        localStorage.setItem("monthlyCategories", JSON.stringify(monthlyCategoriesData));
        updateUI();
        inputBudget.value = "";

        if (typeof renderHistoryTable === "function") {
            renderHistoryTable();
        }
    }

    function addCategory() {
        let categoryId = document.getElementById("category-name").value;
        let limitRaw = document.getElementById("category-limit").value;
        let limit = Number(limitRaw);
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));

        if(!categoryId){
            alert("vui lòng chọn danh mục!");
            return;
        }
        if (limitRaw === "") {
            alert("Vui lòng nhập hạn mức hợp lệ!");
            return;
        }
        if(isNaN(limit) || limit <= 0){
            alert("Vui lòng nhập hạn mức > 0");
            return;
        }
        let monthlyCategoriesData = JSON.parse(localStorage.getItem("monthlyCategories")) || [];
        let record = monthlyCategoriesData.find(item => item.userId == userId && item.month == month);

        if (!record) {
            record = {
                id: Date.now(),
                userId: userId,
                month: month,
                categories: []
            };
            monthlyCategoriesData.push(record);
        }

        if (editCategoryId !== null) {
            let cat = record.categories.find(c => c.id === editCategoryId);
            if (cat) {
                cat.categoryId = Number(categoryId);
                cat.budget = limit;
            }
            editCategoryId = null;
            const addBtn = document.querySelector(".btn-purple");
            addBtn.innerText = "Thêm danh mục";
        } else {
            record.categories.push({
                id: Date.now(),
                categoryId: Number(categoryId),
                budget: limit
            });
        }

        localStorage.setItem("monthlyCategories", JSON.stringify(monthlyCategoriesData));
        updateUI();
        renderCategories();
        resetCategoryForm();
    }

    function editCategory(id) {
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));
        let monthlyCategoriesData = JSON.parse(localStorage.getItem("monthlyCategories")) || [];
        let record = monthlyCategoriesData.find(item => item.userId == userId && item.month == month);

        if (!record) return;

        let category = record.categories.find(cat => cat.id === id);
        if (!category) return;

        document.getElementById("category-name").value = category.categoryId;
        document.getElementById("category-limit").value = category.budget;
        editCategoryId = id;

        const addBtn = document.querySelector(".btn-purple");
        addBtn.innerText = "Cập nhật danh mục";
    }

    function deleteCategory(id) {
        deleteCategoryId = id;
        console.log("click delete", id);
        document.getElementById("deleteModal").classList.add("show");
    }

    function confirmDelete() {
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));
        let monthlyCategoriesData = JSON.parse(localStorage.getItem("monthlyCategories")) || [];
        let record = monthlyCategoriesData.find(item => item.userId == userId && item.month == month);

        if (!record) return;

        record.categories = record.categories.filter(cat => Number(cat.id) !== Number(deleteCategoryId));
        localStorage.setItem("monthlyCategories", JSON.stringify(monthlyCategoriesData));

        deleteCategoryId = null;
        closeDeleteModal();
        renderCategories();
        updateUI(); 
    }

    function closeDeleteModal() {
        document.getElementById("deleteModal").classList.remove("show");
        deleteCategoryId = null;
    }

    function resetCategoryForm() {
        document.getElementById("category-name").value = "";
        document.getElementById("category-limit").value = "";
        editCategoryId = null;
        const addBtn = document.querySelector(".btn-purple");
        if (addBtn) addBtn.innerText = "Thêm danh mục";
    }


    function addCategoryToSystem(name, imageUrl) {
        let allCats = JSON.parse(localStorage.getItem("categories")) || [];
        allCats.push({
            id: Date.now(),
            name: name,
            imageUrl: imageUrl,
            status: true
        });
        localStorage.setItem("categories", JSON.stringify(allCats));
    }


    function addTransaction() {
        let amount = Number(document.getElementById("trans-amount").value);
        let categoryId = document.getElementById("trans-category").value;
        let note = document.getElementById("trans-note").value;
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));

        if (!amount || amount <= 0 || !categoryId) {
            alert("Vui lòng nhập số tiền và chọn danh mục!");
            return;
        }

        let allTransactions = JSON.parse(localStorage.getItem("transactions")) || [];
        let newTrans = {
            id: Date.now(),
            userId: userId,
            createdDate: month,
            total: amount,
            description: note,
            categoryId: Number(categoryId)
        };

        allTransactions.push(newTrans);
        localStorage.setItem("transactions", JSON.stringify(allTransactions));

        document.getElementById("trans-amount").value = "";
        document.getElementById("trans-note").value = "";
        document.getElementById("trans-category").value = "";

        updateUI();
        if (typeof renderHistoryTable === "function") {
            renderHistoryTable();
        }
    }

    function updateUI() {
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));

        let monthlyCategoriesData = JSON.parse(localStorage.getItem("monthlyCategories")) || [];
        let allTransactions = JSON.parse(localStorage.getItem("transactions")) || [];

        let record = monthlyCategoriesData.find(item => item.userId == userId && item.month == month);
        let totalBudget = record ? Number(record.total) : 0;

        let totalSpent = allTransactions
            .filter(t => t.userId == userId && t.createdDate === month)
            .reduce((sum, t) => sum + Number(t.total), 0);

        let balance = Number(totalBudget) - Number(totalSpent);

        let balanceElement = document.getElementById("balance");
        if (balanceElement) balanceElement.innerText = formatMoney(balance);

        let totalBudgetBtn = document.querySelector(".budget-value");
        if (totalBudgetBtn) totalBudgetBtn.innerText = formatMoney(totalBudget);

        if (typeof renderCategories === "function") renderCategories();
        renderTransCategoryOptions();
    }

    function renderCategories() {
        let container = document.getElementById("category-list");
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));

        let monthlyCategoriesData = JSON.parse(localStorage.getItem("monthlyCategories")) || [];
        let categoriesList = JSON.parse(localStorage.getItem("categories")) || [];

        let record = monthlyCategoriesData.find(item => item.userId == userId && item.month == month);

        container.innerHTML = "";
        if (!record || !record.categories || record.categories.length === 0) {
            container.innerHTML = "<p>Chưa có danh mục cho tháng này</p>";
            return;
        }

        record.categories.forEach(cat => {
            let categoryInfo = categoriesList.find(c => c.id == cat.categoryId);
            if (categoryInfo) {
                container.innerHTML += `
                    <div class="category-item">
                        <img src="../anh/Attach money.png">
                        <div class="cat-actions"> 
                            <img src="../anh/dau x.png" onclick="deleteCategory(${cat.id})"> 
                            <img src="../anh/but chi.png" onclick="editCategory(${cat.id})"> 
                        </div>
                        <div class="cat-info">
                            <strong>${categoryInfo.name}</strong>
                            <span>${formatMoney(cat.budget)}</span>
                        </div>
                    </div>`;
            }
        });
    }

    function renderCategoryOptions() {
        let select = document.getElementById("category-name");
        let categoriesList = JSON.parse(localStorage.getItem("categories")) || [];
        select.innerHTML = `<option value="">Chọn danh mục</option>`;
        categoriesList.forEach(cat => {
            if (cat.status) {
                select.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
            }
        });
    }

    function renderTransCategoryOptions() {
        let select = document.getElementById("trans-category");
        let month = getSelectedMonth();
        let userId = Number(localStorage.getItem("currentUserId"));
        
        let categoriesList = JSON.parse(localStorage.getItem("categories")) || [];
        let monthlyCategoriesData = JSON.parse(localStorage.getItem("monthlyCategories")) || [];
        let record = monthlyCategoriesData.find(item => item.userId == userId && item.month == month);

        select.innerHTML = `<option value="">Chọn danh mục chi tiêu</option>`;
        if (record && record.categories && record.categories.length > 0) {
            record.categories.forEach(cat => {
                let categoryInfo = categoriesList.find(c => c.id == cat.categoryId);
                if (categoryInfo && categoryInfo.status) {
                    select.innerHTML += `<option value="${categoryInfo.id}">${categoryInfo.name}</option>`;
                }
            });
        } else {
            select.innerHTML = `<option value="">(Tháng này chưa có danh mục)</option>`;
        }
    }


    function renderPaginationButtons(totalItems) {
        const paginationDiv = document.getElementById("pagination");
        paginationDiv.innerHTML = ""; 

        const totalPages = Math.ceil(totalItems / rowsPerPage);
        if (totalPages <= 1) return; 

        
        const prevBtn = document.createElement("button");
        prevBtn.className = "page-btn";
        prevBtn.innerHTML = `<img src="../anh/arrow left.png" alt="Prev">`;
        prevBtn.disabled = currentPage === 1; 
        prevBtn.onclick = () => {
            if (currentPage > 1) {
                currentPage--;
                renderHistoryTable();
            }
        };
        paginationDiv.appendChild(prevBtn);

        
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement("button");
            btn.innerText = i;
            
            btn.className = (i === currentPage) ? "page-btn active" : "page-btn";
            
            btn.onclick = () => {
                currentPage = i;
                renderHistoryTable();
            };
            paginationDiv.appendChild(btn);
        }

    
        const nextBtn = document.createElement("button");
        nextBtn.className = "page-btn";
        nextBtn.innerHTML = `<img src="../anh/arrow right.png" alt="Next">`;
        nextBtn.disabled = currentPage === totalPages; 
        nextBtn.onclick = () => {
            if (currentPage < totalPages) {
                currentPage++;
                renderHistoryTable();
            }
        };
        paginationDiv.appendChild(nextBtn);
    }

    let currentPage = 1;
    const rowsPerPage = 5;
    const gap = 5;

    function renderHistoryTable() {
        const tbody = document.querySelector(".history-table tbody");
        if (!tbody) return;

        const month = getSelectedMonth();
        const userId = Number(localStorage.getItem("currentUserId"));
        const keyword = document.getElementById("search-note").value;
        const sortType = document.getElementById("sort-price").value; 

        const allTransactions = JSON.parse(localStorage.getItem("transactions")) || [];
        const categoriesList = JSON.parse(localStorage.getItem("categories")) || [];
        let processedData = filterTransactions(allTransactions, userId, month, keyword);
        processedData = sortTransactions(processedData, sortType);
        const dataToRender = paginateTransactions(processedData, currentPage, rowsPerPage);

        tbody.innerHTML = ""; 

        if (processedData.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">Không tìm thấy giao dịch nào</td></tr>`;
        } else {
            dataToRender.forEach((t, index) => {
                const cat = categoriesList.find(c => c.id == t.categoryId);
                const stt = (currentPage - 1) * rowsPerPage + index + 1;
                
                tbody.innerHTML += `
                    <tr>
                        <td>${stt}</td>
                        <td>${cat ? cat.name : "N/A"}</td>
                        <td>${formatMoney(t.total)}</td>
                        <td>${t.description || ""}</td>
                        <td>
                            <button onclick="deleteTrans(${t.id})" style="border:none; background:none; cursor:pointer;">
                                <img src="../anh/Vector.png" alt="Xóa" >
                            </button>
                        </td>
                    </tr>`;
            });
        }
        renderPaginationButtons(processedData.length);
    }

    function deleteTrans(id) {
        if (confirm("Bạn có muốn xóa giao dịch này không?")) {
            let allTransactions = JSON.parse(localStorage.getItem("transactions")) || []; 
            
            allTransactions = allTransactions.filter(t => t.id !== id);
        
            localStorage.setItem("transactions", JSON.stringify(allTransactions));
            updateUI();
            renderHistoryTable(); 
        }
    }

    function filterTransactions(data, userId, month, keyword) {
        const categoriesList = JSON.parse(localStorage.getItem("categories")) || [];
        const searchKey = keyword.toLowerCase();

        return data.filter(t => {
            const matchesUser = t.userId == userId;
            const matchesMonth = t.createdDate === month;
        
            const description = t.description ? t.description.toLowerCase() : "";
            const categoryObj = categoriesList.find(c => c.id == t.categoryId);
            const categoryName = categoryObj ? categoryObj.name.toLowerCase() : "";

            const matchesKeyword = description.includes(searchKey) || categoryName.includes(searchKey);

            return matchesUser && matchesMonth && matchesKeyword;
        });
    }

    function sortTransactions(data, type) {
        if (!type) return data; 
        const sortedData = [...data]; 
        return sortedData.sort((a, b) => {
            if (type === "asc") return a.total - b.total;
            if (type === "desc") return b.total - a.total;
            return 0;
        });
    }

    function paginateTransactions(data, page, size) {
        let start = (page - 1) * size;
        return data.slice(start, start + size);
    }

    function handleSearch() {
        currentPage = 1; 
        renderHistoryTable();
    }

    
    window.onload = function () {
        initDatabase();
        currentUser = loadCurrentUser();

        if (!currentUser) {
            window.location.href = "dangnhap.html";
            return;
        }

        let monthInput = document.querySelector("input[type='month']");
        monthInput.value = "";
        monthInput.addEventListener("change", function(){
            currentPage = 1;
            updateUI();
            renderHistoryTable();
        });

        const accountBtn = document.getElementById("accountBtn");
        const dropdownMenu = document.getElementById("dropdownMenu");
        accountBtn.addEventListener("click", function () {
            dropdownMenu.classList.toggle("show");
        });

        updateUI();
        renderCategoryOptions();
        renderTransCategoryOptions();
        document.body.style.display = "block";              
    };

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && editCategoryId !== null) {
            resetCategoryForm();
        }
    });