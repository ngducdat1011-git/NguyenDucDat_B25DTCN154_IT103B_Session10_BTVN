let squad = [

    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },

    { id: 3, name: "Le Van C", goals: 0, position: "DF" },

    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

    { id: 5, name: "Dang Van E", goals: 0, position: "GK" }

];

let choose = 0;

do {
    choose = +prompt(`Mời nhập lựa chọn:
        1. Hiển thị danh sách đội bóng
        2. Thêm cầu thủ mới
        3. Tìm kiếm cầu thủ theo ID
        4. Cập nhật thành tích
        5. Chuyển nhượng cầu thủ (Xóa cầu thủ)
        0. Thoát chương trình`
    );
    switch (choose) {
        case 0:
            console.log("Thoát chương trình");
            break;
        case 1:
            //Hiển thi danh sách đội bóng
            displaySquad();
            break;
        case 2:
            //Thêm cầu thủ mới
            addPlayer();
            break;
        case 3:
            //Tìm tên cầu thủ theo ID
            findPlayerById();
            break;
        case 4:
            //Cập nhật thành tích
            updateGoals();
            break;
        case 5:
            break;
        default:
            console.log("Lựa chọn không hợp lệ");
    }
} while (choose !== 0);

//Hàm hiển thị danh sách cầu thủ
function displaySquad() {
    for (let i = 0; i < squad.length; i++) {
        console.log(
            `MÃ: ${squad[i].id} - ${squad[i].name}(${squad[i].position}): ${squad[i].goals} bàn`
        );
    }
}

function addPlayer() {
    let newName = prompt("Nhập tên cầu thủ mới:");
    let newGoals = +prompt("Nhập số bàn thắng:");
    let newPosition = prompt("Nhập vị trí cầu thủ:");
    // let newId = squad.length + 1;
    let newId = Math.floor(Math.random() * 10000) + Date.now(); // Tạo ID ngẫu nhiên
    let new_player = {
        id: newId,
        name: newName,
        goals: newGoals,
        position: newPosition
    };
    squad.push(new_player);
    alert("Đã thêm cầu thủ thành công!");
}


function findPlayerById() {
    let searchId = +prompt("Nhập ID cầu thủ cần tìm:");
    let result = squad.find((item) => item.id == searchId);
    if (result) {
        console.log(
            `TÌM THẤY: MÃ: ${result.id} - ${result.name}(${result.position}): ${result.goals} bàn`, result
        );
    } else {
        alert(`Không tìm thấy cầu thủ với ID ${searchId}.`);
    }
}


function updateGoals() {
    let searchId = +prompt("Nhập ID cầu thủ vừa ghi bàn:");
    let index_update = squad.findIndex((item) => {
        return item.id == searchId;
    });
    if (index_update != -1) {
        //Tìm thấy cầu thủ
        squad[index_update].goals += 1;
        alert(`Đã cập nhật bàn thắng cho cầu thủ ${squad[index_update].name} thành ${squad[index_update].goals} bàn`);
    } else {
        alert(`Không tìm thấy cầu thủ với vị trí ${searchId}`);
    }
}

function transferPlayer() {
    let searchId = +prompt("Nhập vào ID cầu thủ cần xóa");
    let index_delete = squad.findIndex((item) => {
        return item.id == searchId;
    });
    let
    if (index_delete != -1) {
        squad.splice(index_delete, 1);
        alert(`Đã xóa cầu thủ thành công!`);
    } else {
        alert(`Không tìm thấy cầu thủ với ID ${searchId}`);
    }
}
