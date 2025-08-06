
// var numericInput = document.getElementById("numericInput");
// var virtualKeyboard = document.getElementById("virtualKeyboard");
// var editableTable = document.getElementById("editable-table");
var tbody = document.getElementById("table-body");
var addRow = document.getElementById("addRow");
var deleteRow = document.getElementById("deleteRow");
var code = "";
var orgNumber = "";
var unitNumber = "";
var billTypeNumber = "";
var supplierNumber = "";
var auxPropId = "";
var lotNumber = "";
var extAuxUnitNumber = "";
var qty6 = "";
var baseUnitNumber = "";
var actReceiveQty = "";
var barCode = document.getElementById("barCode");
var popupCounter = 0;
var checker = document.getElementById("checker");
var receiveFid = "";
var receiveFEntryId = "";

var xsy="";
var ywbm="";
var kh="";
var ck="";
var upstreamNumber="";

function focusBarCode() {
    document.getElementById("barCode").focus();
}

barCode.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault(); // 阻止默认的换行行为
        // 在这里执行你想要触发的事件
        selectBarCode();
    }
});

function checkEnter(event, barCode) {
    if (event.key === "Enter") {
        event.preventDefault(); // 阻止默认的换行行为
        // 在这里执行你想要触发的事件
        var dataBody = document.getElementById("table-body");
        var lastRow = dataBody.rows[dataBody.rows.length - 1];
        var seq = lastRow.cells[1].textContent;
        createRows(seq, barCode);
    }
}

function selectBarCode(){
    var barCode = document.getElementById("barCode");

    if(barCode.value !== "") {
        $.ajax({
            type: "get",
            url: "check/barCode",
            data: {
                param: barCode.value
            },
            success: function (data) {
                if (data.length > 0) {
                    /*这个方法里是ajax发送请求成功之后执行的代码*/
                    showData(data);
                    code = barCode.value;
                } else {
                    alert("该条码不存在！");
                }
            },
            error: function (msg) {
                alert("ajax连接异常：" + msg);
            }
        });
    }
    calculateSum();
}
function showData(data) {
    $("#checkNumber").val("自动生成");
    $("#checkBillNumber").val("自动生成");
    $("#sourceBillNo").val(data[0][0]);
    $("#supplier").val(data[0][1]);
    $("#materialNumber").val(data[0][2]);
    $("#materialName").val(data[0][3]);
    $("#doorWidth").val(data[0][5]);
    $("#checker").val("");
    $("#checkDate").val(formatDate(new Date(),"yyyy-MM-dd"));
    orgNumber = data[0][6];
    unitNumber = data[0][7];
    billTypeNumber = data[0][8];
    supplierNumber = data[0][9];
    auxPropId = data[0][10];
    lotNumber = data[0][11];
    extAuxUnitNumber = data[0][12];
    qty6 = data[0][13];
    baseUnitNumber = data[0][14];
    actReceiveQty = data[0][15];
    receiveFid = data[0][16];
    receiveFEntryId = data[0][17];
    //18业务员19业务部门20仓库
    xsy= data[0][18];
    ywbm= data[0][19];
    ck= data[0][20];



    // for (var i = 0; i < data.length; i++) {
    //     var row = tbody.insertRow();
    //     var msCell = row.insertCell(0);
    //     msCell.contentEditable = "true";
    //     var jhCell = row.insertCell(1);
    //     var tmCell = row.insertCell(2);
    //     var wtCell = row.insertCell(3);
    //     wtCell.contentEditable = "true";
    //
    //     tmCell.innerHTML = data[i][4];
    //     msCell.innerHTML = data[i][5];
    //     // makeEditable('editable-table', {
    //     //     editableColumns: [1, 4] // 米数和问题列可编辑
    //     // });
    // }
}
var isClick = true;
function saveCheckList(){
    if(isClick) {
    //定时器
        isClick = false;
        setTimeout(function() {
            isClick = true;
        }, 2500);//1秒内不能重复点击
    }else{
        alert("请不要短时间内重复点击按钮")
        return;
    }
    var barCode = document.getElementById("barCode");
    var checkListArray = [];

    // 遍历每一行
    $("#table-body tr").each(function() {
        var meter = $(this).find("td:eq(0)").text();
        var seq = $(this).find("td:eq(1)").text();
        var barCode = $(this).find("td:eq(2)").text();
        var note = $(this).find("td:eq(3)").text();

        checkListArray.push({
            meter: meter,
            seq: seq,
            barCode: barCode,
            note: note
        });
    });

    var checkNumber = $("#checkNumber").val();

    var checkList = {
        materialNumber: $("#materialNumber").val(),
        materialName: $("#materialName").val(),
        checkDate: $("#checkDate").val(),
        specification: $("#doorWidth").val(),
        isPass: $("#isPass").val(),
        orgNumber: orgNumber,
        unitNumber: unitNumber,
        billTypeNumber: billTypeNumber,
        supplierNumber: supplierNumber,
        auxPropId: auxPropId,
        lotNumber: lotNumber,
        extAuxUnitNumber: extAuxUnitNumber,
        qty6: qty6,
        baseUnitNumber: baseUnitNumber,
        actReceiveQty: actReceiveQty,
        bagNumber: $("#bagNumber").val(),
        bagNote: $("#bagProblem").val(),
        sourceBillNo: $("#sourceBillNo").val(),
        checkerNumber: $("#checker").val(),
        fid: checkNumber,
        receiveFid: receiveFid,
        receiveFEntryId: receiveFEntryId,
        xsy:xsy,
        ywbm:ywbm,
        ck:ck,
        checkBillNumber: $("#checkBillNumber").val(),

        checkListArray: checkListArray,
        phvalue: $("#phvalue").val(),
        omvalue: $("#omvalue").val(),
        wmvalue: $("#wmvalue").val(),
        mfvalue: $("#mfvalue").val()
    };


    if((barCode.value !== "" || checkNumber !== "") && checkNumber !== "上传中") {
        $.ajax({
            type: "post",
            url: "check/checkList",

            data: JSON.stringify(checkList),
            contentType: "application/json",
            success: function (data) {
                console.log("checkList:"+JSON.stringify(checkList));
                if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                    $("#checkNumber").val(data["Result"]["ResponseStatus"]["SuccessEntitys"][0]["Id"]);
                    /*这个方法里是ajax发送请求成功之后执行的代码*/
                    alert("上传成功！" + data["Result"]["ResponseStatus"]["SuccessEntitys"][0]["Number"]);
                    $("#myButton").prop("disabled", true);
                    setTimeout(function () {
                        $(".alert").hide(); // 2秒后隐藏弹窗
                    }, 2000);
                } else {
                    var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                    $("#checkNumber").val("自动生成");
                    $("#checkBillNumber").val("自动生成");
                    alert(errors);
                }
            },
            error: function (msg) {
                alert("ajax连接异常：" + msg);
            }
        });
        $("#checkNumber").val("上传中");
        $("#checkBillNumber").val("上传中");
    }
}




function showCheckListData(data) {
    $("#checkNumber").val("自动生成");
    $("#sourceBillNo").val(data[0][0]);
    // $("#supplier").val(data[0][1]);
    // $("#materialNumber").val(data[0][2]);
    // $("#materialName").val(data[0][3]);
    // $("#doorWidth").val(data[0][5]);
    // $("#checker").val("");
    // $("#checkDate").val(formatDate(new Date(),"yyyy-MM-dd"));
    // orgNumber = data[0][6];
    // unitNumber = data[0][7];
    // billTypeNumber = data[0][8];
    // supplierNumber = data[0][9];
    // auxPropId = data[0][10];
    // lotNumber = data[0][11];
    // extAuxUnitNumber = data[0][12];
    // qty6 = data[0][13];
    // baseUnitNumber = data[0][14];
    // actReceiveQty = data[0][15];
    // for (var i = 0; i < data.length; i++) {
    //     var row = tbody.insertRow();
    //     var msCell = row.insertCell(0);
    //     msCell.contentEditable = "true";
    //     var jhCell = row.insertCell(1);
    //     var tmCell = row.insertCell(2);
    //     var wtCell = row.insertCell(3);
    //     wtCell.contentEditable = "true";
    //
    //     tmCell.innerHTML = data[i][4];
    //     msCell.innerHTML = data[i][5];
    //     // makeEditable('editable-table', {
    //     //     editableColumns: [1, 4] // 米数和问题列可编辑
    //     // });
    // }
}

function clearData() {
    $("#myButton").prop("disabled", false);
    $("#barCode").val("");
    // $("#isPass").val("合格");
    $("#checkNumber").val("");
    $("#checkBillNumber").val("");
    $("#materialNumber").val("");
    $("#materialName").val("");
    $("#doorWidth").val("");
    // $("#checker").val("");
    $("#difficulty").val("一级");
    $("#bagNumber").val("");
    $("#bagProblem").val("");
    $("#sourceBillNo").val("");
    $("#checkDate").val("");
    $("#supplier").val("");
    orgNumber = "";
    unitNumber = "";
    tbody.innerHTML = "";
    code = "";
    billTypeNumber = "";
    supplierNumber = "";
    auxPropId = "";
    lotNumber = "";
    extAuxUnitNumber = "";
    qty6 = "";
    baseUnitNumber = "";
    actReceiveQty = "";
    receiveFid = "";
    receiveFEntryId = "";
    xsy="";
    ywbm="";
    kh="";
    ck="";
}
function calculateSum() {
    var tableBody = document.getElementById("table-body");
    // 获取所有行
    var rows = tableBody.getElementsByTagName("tr");

    // 遍历行并进行求和
    var allMeter = new Decimal(0);
    for (var i = 0; i < rows.length; i++) {
        // 获取当前行的第一个单元格的值
        var cellValue = parseFloat(rows[i].getElementsByTagName("td")[0].textContent);

        // 判断单元格的值是否为有效数字，如果是则进行求和
        if (!isNaN(cellValue)) {
            allMeter = allMeter.plus(cellValue);
        }
    }
    $("#total").text(allMeter);
}


function createRows(seq, barCode) {
    // 创建新行
    var newRow = document.createElement("tr");
    newRow.className = "height30";

    newRow.addEventListener("mouseenter", function () {
        this.style.backgroundColor = 'lightblue'; // 鼠标悬停时的颜色
    });
    newRow.addEventListener("mouseleave", function () {
        this.style.backgroundColor = 'initial'; // 恢复默认颜色
    });

    // 创建新单元格并设置内容
    var cell1 = document.createElement("td");
    // cell1.className = "editable";
    cell1.contentEditable = "true";
    cell1.textContent = "";
    cell1.oninput = function() {
        calculateSum();
    }
    cell1.onkeydown = function(event) {
        checkEnter(event, barCode);
    }
    // 将焦点设置在新单元格中
    setTimeout(function() {
        cell1.focus();
    }, 0);
    newRow.appendChild(cell1);

    var cell2 = document.createElement("td");
    cell2.textContent = (parseInt(seq) + 1).toString();
    newRow.appendChild(cell2);

    var cell3 = document.createElement("td");
    // cell3.textContent = barCode + "-" + (parseInt(seq) + 1).toString();
     cell3.textContent = barCode + "-" + ((parseInt(seq) + 1).toString().length === 1 ? '0' + (parseInt(seq) + 1) : (parseInt(seq) + 1).toString());
    // var testvalue=(parseInt(seq) + 1).toString().length === 1 ? '0' + (parseInt(seq) + 1) : (parseInt(seq) + 1).toString()
    newRow.appendChild(cell3);

    var cell4 = document.createElement("td");
    // cell4.className = "editable";
    cell4.contentEditable = "true";
    cell4.textContent = "";
    cell4.onkeydown = function(event) {
        checkEnter(event, barCode);
    }
    newRow.appendChild(cell4);

    cell1.addEventListener("click", function () {
        resetTableColors();
        addClickedClass(cell1,cell2,cell3,cell4);
    });
    cell2.addEventListener("click", function () {
        resetTableColors();
        addClickedClass(cell1,cell2,cell3,cell4);
    });
    cell3.addEventListener("click", function () {
        resetTableColors();
        addClickedClass(cell1,cell2,cell3,cell4);
    });
    cell4.addEventListener("click", function () {
        resetTableColors();
        addClickedClass(cell1,cell2,cell3,cell4);
    });

    function resetTableColors() {
        var body = document.getElementById("table-body");
        var rows = body.getElementsByTagName('tr');
        for (var j = 0; j < rows.length; j++) {
            var cells = rows[j].getElementsByTagName('td');
            for (var i = 0; i < cells.length; i++) {
                cells[i].classList.remove('clicked'); // 取消其他行的深蓝色
            }
        }
    }

    function addClickedClass() {
        for (var i = 0; i < arguments.length; i++) {
            arguments[i].classList.add('clicked'); // 单击时添加深蓝色
        }
    }

    // 将新行添加到tbody中
    tbody.appendChild(newRow);

    // makeEditable('editable-table', {
    //     editableColumns: [1, 4] // 米数和问题列可编辑
    // });
}

addRow.addEventListener("click", function() {
    var seq = "0";
    var barCode = document.getElementById("barCode").value;
    if(code !== "")
    {
        barCode = code;
    }
    var dataBody = document.getElementById("table-body");

    if(dataBody.rows.length > 0) {
        var lastRow = dataBody.rows[dataBody.rows.length - 1];
        seq = lastRow.cells[1].textContent;
        createRows(seq, barCode);
    }

    if(dataBody.rows.length === 0) {
        if (barCode !== "") {
            $.ajax({
                type: "get",
                url: "check/selectCheckList",
                data: {
                    param: barCode
                },
                success: function (data) {
                    if (data.length > 0) {
                        /*这个方法里是ajax发送请求成功之后执行的代码*/
                        seq = data[0][0];//查询返回检验单卷号
                        createRows(seq, barCode);
                    }
                    else
                    {
                        createRows(seq, barCode);
                    }
                }
            });
        }
        else {
            createRows(seq, barCode);
        }
    }
});

deleteRow.addEventListener("click", function() {
    // var rows = document.querySelectorAll("tbody tr");
    //
    // rows.forEach(function(row) {
    //     row.addEventListener("click", function() {
    //         // 移除其他行的焦点样式
    //         rows.forEach(function(r) {
    //             r.classList.remove("focused-row");
    //         });
    //
    //         // 添加焦点样式到当前行
    //         row.classList.add("focused-row");
    //     });
    // });
    // var focusedRow = document.querySelector(".focused-row");
    // if (focusedRow) {
    //     focusedRow.remove(); // 从DOM中删除焦点行
    // }
    var dataBody = document.getElementById("table-body");
    var rowCount = dataBody.rows.length;
    dataBody.deleteRow(rowCount - 1);
    calculateSum();
});


// numericInput.addEventListener("focus", function() {
//     virtualKeyboard.style.display = "block";
// });

// // 在虚拟键盘按钮上添加点击事件处理程序
// virtualKeyboard.addEventListener("click", function(event) {
//     if (event.target.tagName === "BUTTON") {
//         if(event.target.textContent !== 'X') {
//             numericInput.value += event.target.textContent;
//         }
//         else
//         {
//             var currentText = numericInput.value;
//             if (currentText.length > 0) {
//                 numericInput.value = currentText.slice(0, -1); // 删除最后一个字符
//             }
//         }
//     }
// });

// var printButton = document.getElementById("printButton");
//
// printButton.addEventListener("click", function() {
//     window.print(); // 调用浏览器的打印功能
// });


// function makeEditable(tableId, config) {
//     // 默认配置
//     const defaultConfig = {
//         editableColumns: [1,4], // 可编辑列的下标（从 0 开始）
//     };
//     // 合并配置
//     const mergedConfig = Object.assign(defaultConfig, config);
//     // 获取表格元素
//     const table = document.getElementById(tableId);
//     // 获取表体
//     const tbody = table.querySelector('tbody');
//     // 获取所有可编辑单元格
//     const editableCells = Array.from(tbody.querySelectorAll('.editable'));
//     // 为每个可编辑单元格添加 click 事件监听器
//     editableCells.forEach(cell => {
//         cell.addEventListener('click', () => {
//             // 获取单元格中的原数据
//             const originalData = cell.textContent;
//             // 创建一个文本框
//             const input = document.createElement('input');
//             // 设置文本框的初始值为原数据
//             input.value = originalData;
//             // 将文本框插入到单元格中
//             cell.textContent = '';
//             cell.appendChild(input);
//             // 为文本框添加 blur 事件监听器
//             input.addEventListener('blur', () => {
//                 // 获取文本框中的新数据
//                 const newData = input.value;
//                 // 获取单元格的下标
//                 const cellIndex = Array.from(cell.parentElement.children).indexOf(cell);
//                 // 判断单元格是否可编辑
//                 if (mergedConfig.editableColumns.includes(cellIndex)) {
//                     cell.textContent = newData;
//                 } else {
//                     // 单元格不可编辑，直接更新数据
//                     cell.textContent = newData;
//                 }
//             });
//             // 让文本框获得焦点
//             input.focus();
//         });
//     });
// }

/**
 * 格式化函数 ， 给日期格式化
 * date为 new Date()对象， fmt为 'yyyy-MM-dd hh:mm:ss'的格式
 */
function formatDate(date, fmt) {
    //获取年份
    if (/(y+)/.test(fmt)) {
        // 把数字变成字符串
        let dateY = date.getFullYear() + "";
        //RegExp.$1 在判断中出现过，且是括号括起来的，所以 RegExp.$1 就是 "yyyy"
        fmt = fmt.replace(RegExp.$1, dateY.substr(4 - RegExp.$1.length));
    }

    //获取其他
    let o = {
        "M+": date.getMonth() + 1,
        "d+": date.getDate(),
        "h+": date.getHours(),
        "m+": date.getMinutes(),
        "s+": date.getSeconds(),
    };
    for (const k in o) {
        if (new RegExp(`(${k})`).test(fmt)) {
            let str = o[k] + "";
            fmt = fmt.replace(
                RegExp.$1,
                RegExp.$1.length == 1 ? str : padLeftZero(str)
            );
        }
    }
    return fmt;
}

function padLeftZero(str) {
    return ("00" + str).substr(str.length);
}

var openHistoryButton = document.getElementById("openHistoryButton");

// 模拟历史记录数据
var historyRecords = [
    { id: 1, details: ["Details for Entry 1"] },
    { id: 2, details: ["Details for Entry 2"] }
    // ...
];

// 绑定按钮点击事件
openHistoryButton.addEventListener("click", function() {
    openHistoryPopup();
});

var popup = null; // 用于存储当前弹出窗口的引用

// 打开金蝶检验单弹出框
function openHistoryPopup() {
    if (popup !== null && !popup.closed) {
        popup.close();
        popup = null; // 将窗口引用置为空
    }

    popupCounter++;
    var left = (window.innerWidth - 800) / 2; // 800是新窗口的宽度
    var top = (window.innerHeight - 600) / 2; // 600是新窗口的高度
    popup = window.open('URL', '金蝶检验单' + popupCounter, 'width=800, height=600, left=' + left + ', top=' + top);
    var popupDocument = popup.document;

    popupDocument.write("<h1>" +
        "<meta charset=\"UTF-8\">\n" +
        "    <meta name=\"viewport\"\n" +
        "          content=\"maximum-scale=1.0,minimum-scale=1.0,user-scalable=0,width=device-width,initial-scale=1.0\"/>\n" +
        "    <meta name=\"format-detection\" content=\"telephone=no, email=no, date=no, address=no\">\n" +
        "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n" +
        "    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">\n" +
        "    <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\"/>\n" +
        "    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge,chrome=1\">\n" +
        "    <meta name=\"format-detection\" content=\"telephone=no\"/>\n" +
        "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\"/>\n" +
        "    <meta content=\"black\" name=\"apple-mobile-web-app-status-bar-style\">\n" +
        "    <link href=\"/css/bksystem.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/font/iconfont.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/css/module.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/css/pages.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <title>白坯检验</title>\n" +
        "    <script src=\"/js/jquery-1.9.1.min.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/jquery.nicescroll.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/HUpages.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/common.js\" type=\"text/javascript\"></script>" +
        "</h1>");

    var buttonDiv = popupDocument.createElement("div");
    buttonDiv.className = "operation mb15";

    var buttonSubmit = popupDocument.createElement("button");
    buttonSubmit.className = "btn button_btn btn-green margin";
    buttonSubmit.type = "button";
    buttonSubmit.textContent = "提交";
    buttonSubmit.addEventListener("click", function () {
        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
        if (deepBlueRows.length > 0) {
            // 如果有深蓝色行
            if(deepBlueRows[1].textContent === "创建" || deepBlueRows[1].textContent === "重新审核")
            {
                $.ajax({
                    type: "get",
                    url: "check/submitCheckList",
                    data: {
                        param: deepBlueRows[0].textContent
                    },
                    success: function (data) {
                        if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                            /*这个方法里是ajax发送请求成功之后执行的代码*/
                            popup.alert("提交成功！");
                            deepBlueRows[1].textContent = "审核中";
                        } else {
                            var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                            popup.alert(errors);
                        }
                    },
                    error: function (msg) {
                        popup.alert("ajax连接异常：" + msg);
                    }
                });
            }
            else {
                popup.alert("只有创建或重新审核的单据才可以提交！");
            }

        } else {
            // 如果没有深蓝色行
            popup.alert("请选择行");
        }
    });

    var buttonAudit = popupDocument.createElement("button");
    buttonAudit.className = "btn button_btn btn-green margin";
    buttonAudit.type = "button";
    buttonAudit.textContent = "审核";
    buttonAudit.addEventListener("click", function () {
        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
        if (deepBlueRows.length > 0) {
            // 如果有深蓝色行
            if(deepBlueRows[1].textContent === "审核中")
            {
                $.ajax({
                    type: "get",
                    url: "check/auditCheckList",
                    data: {
                        param: deepBlueRows[0].textContent
                    },
                    success: function (data) {
                        if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                            /*这个方法里是ajax发送请求成功之后执行的代码*/
                            popup.alert("审核成功！");
                            deepBlueRows[1].textContent = "已审核";
                        } else {
                            var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                            popup.alert(errors);
                        }
                    },
                    error: function (msg) {
                        popup.alert("ajax连接异常：" + msg);
                    }
                });
            }
            else {
                popup.alert("只有审核中的单据才可以审核！");
            }

        } else {
            // 如果没有深蓝色行
            popup.alert("请选择行");
        }
    });

    var buttonUnAudit = popupDocument.createElement("button");
    buttonUnAudit.className = "btn button_btn btn-danger margin";
    buttonUnAudit.type = "button";
    buttonUnAudit.textContent = "反审核";
    buttonUnAudit.addEventListener("click", function () {
        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
        if (deepBlueRows.length > 0) {
            // 如果有深蓝色行
            if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核")
            {
                $.ajax({
                    type: "get",
                    url: "check/unAuditCheckList",
                    data: {
                        param: deepBlueRows[0].textContent
                    },
                    success: function (data) {
                        if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                            /*这个方法里是ajax发送请求成功之后执行的代码*/
                            popup.alert("反审核成功！");
                            deepBlueRows[1].textContent = "重新审核";
                        } else {
                            var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                            popup.alert(errors);
                        }
                    },
                    error: function (msg) {
                        popup.alert("ajax连接异常：" + msg);
                    }
                });
            }
            else {
                popup.alert("只有审核中或已审核的单据才可以反审核！");
            }

        } else {
            // 如果没有深蓝色行
            popup.alert("请选择行");
        }
    });

    var buttonDelete = popupDocument.createElement("button");
    buttonDelete.className = "btn button_btn btn-danger margin";
    buttonDelete.type = "button";
    buttonDelete.textContent = "删除";
    buttonDelete.addEventListener("click", function () {
        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
        if (deepBlueRows.length > 0) {
            // 如果有深蓝色行
            if(deepBlueRows[1].textContent === "暂存" || deepBlueRows[1].textContent === "创建" || deepBlueRows[1].textContent === "重新审核")
            {
                $.ajax({
                    type: "get",
                    url: "check/deleteCheckList",
                    data: {
                        param: deepBlueRows[0].textContent
                    },
                    success: function (data) {
                        if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                            /*这个方法里是ajax发送请求成功之后执行的代码*/
                            popup.alert("删除成功！");
                            deepBlueRows[1].textContent = "已删除";
                        } else {
                            var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                            popup.alert(errors);
                        }
                    },
                    error: function (msg) {
                        popup.alert("ajax连接异常：" + msg);
                    }
                });
            }
            else {
                popup.alert("只有暂存、创建、重新审核的单据才可以删除！");
            }

        } else {
            // 如果没有深蓝色行
            popup.alert("请选择行");
        }
    });

    var datePicker = popupDocument.createElement("input");
    datePicker.type = "date";
    datePicker.id = "inspectionDateFilter"; // 设置id以便后续操作
    datePicker.className = "datepicker";

// 监听日期选择器的变化事件
    datePicker.addEventListener('change', function() {
        var selectedDate = datePicker.value; // 获取所选的日期
        // 遍历表格中的每一行，根据选择的日期来进行过滤
        var rows = tableBody.getElementsByTagName('tr');
        for (var i = 0; i < rows.length; i++) {
            var inspectionDateCell = rows[i].getElementsByTagName('td')[7]; // 假设检验日期所在的列是第8列（索引从0开始）
            var inspectionDate = inspectionDateCell.textContent;

            // 如果选择的日期与检验日期不匹配，则隐藏该行
            if (selectedDate !== inspectionDate && selectedDate !== "") {
                rows[i].style.display = 'none';
            } else {
                rows[i].style.display = ''; // 显示匹配的行
            }
        }
    });


    var sectionDiv = popupDocument.createElement("div");
    sectionDiv.className = "bk-con-message message-section";
    sectionDiv.style.overflow = "auto";

    var pageDiv = popupDocument.createElement("div");
    pageDiv.className = "pages-style";

    var tableDiv = popupDocument.createElement("div");
    tableDiv.className = "page_content clearfix mb15 table-module tableDiv";
    tableDiv.id = "iframe_box";

    var table = popupDocument.createElement("table");
    table.className = "gallery table table_list table_striped table-bordered";

    var thead = popupDocument.createElement("thead");
    var tr = popupDocument.createElement("tr");
    var th1 = popupDocument.createElement("th");
    th1.textContent = "检验单号";
    var th2 = popupDocument.createElement("th");
    th2.textContent = "单据状态";
    var th3 = popupDocument.createElement("th");
    th3.textContent = "物料编码";
    var th4 = popupDocument.createElement("th");
    th4.textContent = "物料名称";
    var th5 = popupDocument.createElement("th");
    th5.textContent = "检验员";
    var th6 = popupDocument.createElement("th");
    th6.textContent = "包号";
    var th7 = popupDocument.createElement("th");
    th7.textContent = "源单编号";
    var th8 = popupDocument.createElement("th");
    th8.textContent = "检验日期";


    var tableBody = popupDocument.createElement("tbody");
    tableBody.id="tableBody";

    $.ajax({
        type: "get",
        url: "check/selectBPCheckList",
        data: {
            param: "F_BPJY"
        },
        success: function (data) {
            if (data.length > 0) {
                /*这个方法里是ajax发送请求成功之后执行的代码*/
                data.forEach(function (eveData) {
                    var historyEntry = popupDocument.createElement("tr");
                    // historyEntry.style.cursor = "pointer";
                    historyEntry.addEventListener("mouseenter", function () {
                        this.style.backgroundColor = 'lightblue'; // 鼠标悬停时的颜色
                    });
                    historyEntry.addEventListener("mouseleave", function () {
                        this.style.backgroundColor = 'initial'; // 恢复默认颜色
                    });
                    var documentStatus = "";
                    switch (eveData[1]) {
                        case "Z":
                            documentStatus = "暂存";
                            break;
                        case "A":
                            documentStatus = "创建";
                            break;
                        case "B":
                            documentStatus = "审核中";
                            break;
                        case "C":
                            documentStatus = "已审核";
                            break;
                        case "D":
                            documentStatus = "重新审核";
                            break;
                    }
                    var cell = popupDocument.createElement("td");
                    cell.textContent = eveData[0];
                    cell.style.cursor = "pointer";
                    cell.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                        }else{$("#myButton").prop("disabled", false)};
                        fillCurrentTable(eveData);
                        popup.close();
                        // }
                    });
                    var cell2 = popupDocument.createElement("td");
                    cell2.textContent = documentStatus;
                    cell2.style.cursor = "pointer";
                    cell2.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                        }else{$("#myButton").prop("disabled", false)};
                            fillCurrentTable(eveData);
                            popup.close();
                        // }
                    });
                    var cell3 = popupDocument.createElement("td");
                    cell3.textContent = eveData[2];
                    cell3.style.cursor = "pointer";
                    cell3.addEventListener("dblclick", function () {
                    var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                    if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                        popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                        $("#myButton").prop("disabled", true);
                    }else{$("#myButton").prop("disabled", false)};
                            fillCurrentTable(eveData);
                            popup.close();
                        // }
                    });
                    var cell4 = popupDocument.createElement("td");
                    cell4.textContent = eveData[3];
                    cell4.style.cursor = "pointer";
                    cell4.addEventListener("dblclick", function () {
                    var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                    if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                        popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                        $("#myButton").prop("disabled", true);
                    }else{$("#myButton").prop("disabled", false)};
                            fillCurrentTable(eveData);
                            popup.close();
                        // }
                    });

                    var cell5 = popupDocument.createElement("td");//检验员
                    cell5.textContent = eveData[17];
                    cell5.style.cursor = "pointer";
                    cell5.addEventListener("dblclick", function () {
                    var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                    if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                        popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                        $("#myButton").prop("disabled", true);
                    }else{$("#myButton").prop("disabled", false)};
                            fillCurrentTable(eveData);
                            popup.close();
                        // }
                    });
                    var cell6 = popupDocument.createElement("td");//包号
                    cell6.textContent = eveData[4];
                    cell6.style.cursor = "pointer";
                    cell6.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                        }else{$("#myButton").prop("disabled", false)};
                            fillCurrentTable(eveData);
                            popup.close();
                        // }
                    });
                    var cell7 = popupDocument.createElement("td");//源单编码
                    cell7.textContent = eveData[9];
                    cell7.style.cursor = "pointer";
                    cell7.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                        }else{$("#myButton").prop("disabled", false)};
                            fillCurrentTable(eveData);
                            popup.close();
                        // }
                    });
                    var cell8 = popupDocument.createElement("td");//日期

                    var formattedDate = eveData[6].split('T')[0];
                    cell8.textContent = formattedDate;
                    cell8.style.cursor = "pointer";
                    cell8.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                        }else{$("#myButton").prop("disabled", false)};
                            fillCurrentTable(eveData);
                            popup.close();
                        // }
                    });

                    cell.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8);
                    });
                    cell2.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8);
                    });
                    cell3.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8);
                    });
                    cell4.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8);
                    });

                    function resetTableColors() {
                        var body = popupDocument.getElementById("tableBody");
                        var rows = body.getElementsByTagName('tr');
                        for (var j = 0; j < rows.length; j++) {
                            var cells = rows[j].getElementsByTagName('td');
                            for (var i = 0; i < cells.length; i++) {
                                cells[i].classList.remove('clicked'); // 取消其他行的深蓝色
                            }
                        }
                    }

                    function addClickedClass() {
                        for (var i = 0; i < arguments.length; i++) {
                            arguments[i].classList.add('clicked'); // 单击时添加深蓝色
                        }
                    }

                    historyEntry.appendChild(cell);
                    historyEntry.appendChild(cell2);
                    historyEntry.appendChild(cell3);
                    historyEntry.appendChild(cell4);
                    historyEntry.appendChild(cell5);
                    historyEntry.appendChild(cell6);
                    historyEntry.appendChild(cell7);
                    historyEntry.appendChild(cell8);
                    tableBody.appendChild(historyEntry);
                });
            } else {
                alert("白坯检验单不存在！");
            }
        },
        error: function (msg) {
            alert("ajax连接异常：" + msg);
        }
    });

    buttonDiv.appendChild(buttonSubmit);
    buttonDiv.appendChild(buttonAudit);
    buttonDiv.appendChild(buttonUnAudit);
    buttonDiv.appendChild(buttonDelete);
    buttonDiv.appendChild(datePicker);//日期过滤
    popupDocument.body.appendChild(buttonDiv);
    tr.appendChild(th1);
    tr.appendChild(th2);
    tr.appendChild(th3);
    tr.appendChild(th4);
    tr.appendChild(th5);
    tr.appendChild(th6);
    tr.appendChild(th7);
    tr.appendChild(th8);
    thead.appendChild(tr);
    table.appendChild(thead);
    table.appendChild(tableBody);
    tableDiv.appendChild(table);
    pageDiv.appendChild(tableDiv);
    sectionDiv.appendChild(pageDiv);
    popupDocument.body.appendChild(sectionDiv);

}

// 填充当前表格内容
function fillCurrentTable(details) {

    tbody.innerHTML = ""; // 清空表格内容
    // var checkNumber = document.getElementById("checkNumber");
    // checkNumber.textContent = details[0];
    // checkNumber.value = details[10];
    $("#checkNumber").val(details[10]);
    $("#checkBillNumber").val(details[0]);
    $("#materialNumber").val(details[2]);
    $("#materialName").val(details[3]);
    $("#bagNumber").val(details[4]);
    $("#bagProblem").val(details[5]);
    $("#doorWidth").val(details[7]);
    $("#supplier").val(details[8]);
    $("#sourceBillNo").val(details[9]);
    $("#checker").val(details[17]);//检验员
    // $("#checker").val("");
    $("#checkDate").val(details[6].substring(0, details[6].indexOf("T")));
    orgNumber = details[11];
    unitNumber = details[13];

    if(details[12] === "2") {
        billTypeNumber = "SLD03_SYS";
    }
    else{
        billTypeNumber = "SLD01_SYS";
    }
    supplierNumber = details[14];
    receiveFid = details[15];
    receiveFEntryId = details[16];

    $("#phvalue").val(details[18]);
    $("#omvalue").val(details[19]);
    $("#wmvalue").val(details[20]);
    $("#mfvalue").val(details[21]);

    xsy=details[22];
    ywbm=details[23];
    kh=details[24];
    ck=details[25];

    // auxPropId = details[6];
    // lotNumber = details[6];
    // extAuxUnitNumber = details[6];
    // qty6 = details[6];
    // baseUnitNumber = details[6];
    actReceiveQty = "0";

    var decimalsum = new Decimal(0);
    $.ajax({
        type: "get",
        url: "check/selectBPCheckListDetails",
        data: {
            param: details[0]
        },
        success: function (data) {
            if (data.length > 0) {
                /*这个方法里是ajax发送请求成功之后执行的代码*/
                data.forEach(function (eveData) {
                    var newRow = tbody.insertRow();

                    newRow.addEventListener("mouseenter", function () {
                        this.style.backgroundColor = 'lightblue'; // 鼠标悬停时的颜色
                    });
                    newRow.addEventListener("mouseleave", function () {
                        this.style.backgroundColor = 'initial'; // 恢复默认颜色
                    });

                    var newCell = newRow.insertCell();
                    newCell.textContent = eveData[0];
                    newCell.oninput = function () {
                        calculateSum();
                    };
                    console.log("eveData[0]:"+eveData[0]);
                    if (!isNaN(eveData[0])) {
                        decimalsum = decimalsum.plus(eveData[0]);
                    }

                    newCell.contentEditable = "true";
                    var newCell2 = newRow.insertCell();
                    newCell2.textContent = eveData[1];
                    var newCell3 = newRow.insertCell();
                    newCell3.textContent = eveData[2];
                    var newCell4 = newRow.insertCell();
                    newCell4.textContent = eveData[3];
                    newCell4.contentEditable = "true";



                    newCell.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(newCell,newCell2,newCell3,newCell4);
                    });
                    newCell2.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(newCell,newCell2,newCell3,newCell4);
                    });
                    newCell3.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(newCell,newCell2,newCell3,newCell4);
                    });
                    newCell4.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(newCell,newCell2,newCell3,newCell4);
                    });

                    function resetTableColors() {
                        var body = document.getElementById("table-body");
                        var rows = body.getElementsByTagName('tr');
                        for (var j = 0; j < rows.length; j++) {
                            var cells = rows[j].getElementsByTagName('td');
                            for (var i = 0; i < cells.length; i++) {
                                cells[i].classList.remove('clicked'); // 取消其他行的深蓝色
                            }
                        }
                    }

                    function addClickedClass() {
                        for (var i = 0; i < arguments.length; i++) {
                            arguments[i].classList.add('clicked'); // 单击时添加深蓝色
                        }
                    }
                });
                $("#total").text(decimalsum);
                code = data[0][2].substring(0,data[0][2].indexOf("-"));
            } else {
                alert("白坯检验单不存在！");
            }
        },
        error: function (msg) {
            alert("ajax连接异常：" + msg);
        }

    });

}

// // 获取显示区域元素
// var barcodeDisplay = document.getElementById("barcodeDisplay");
//
// // 初始化变量
// var scannedData = "";
// var scanTimeout;
//
// // 监听键盘按键事件
// document.addEventListener("keydown", function(event) {
//     // 清除之前的超时计时
//     clearTimeout(scanTimeout);
//
//     // 获取按下的键
//     var key = event.key;
//
//     // 排除特殊键，如功能键等
//     if (key.length === 1) {
//         // 追加按键到扫描数据
//         scannedData += key;
//
//         // 设置超时，判断扫描完成
//         scanTimeout = setTimeout(function() {
//             displayScannedData(scannedData);
//             scannedData = ""; // 清除扫描数据
//         }, 100); // 超时时间根据扫码枪的速度进行调整
//     }
// });
//
// // 显示扫描到的条码数据
// function displayScannedData(data) {
//     barcodeDisplay.textContent = "Scanned Barcode: " + data;
//     // 这里你可以将数据发送到后端进行进一步处理
// }

$.ajax({
    type: "get",
    url: "check/checker",
    data: {
        param: ""
    },
    success: function (data) {
        if (data.length > 0) {
            /*这个方法里是ajax发送请求成功之后执行的代码*/
            data.forEach(function (eveData) {
                var option = document.createElement("option");
                option.textContent = eveData[1];
                option.value = eveData[0];
                checker.appendChild(option);
            });
        }
    },
    error: function (msg) {
        alert("ajax连接异常：" + msg);
    }
});

var popupDetail = null; // 用于存储当前弹出窗口的引用
var popupDetailCounter = 0;

function printTemplate() {
    var deepBlueRows = document.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
    if(deepBlueRows.length > 0) {
        if (popupDetail !== null && !popupDetail.closed) {
            popupDetail.close();
            popupDetail = null; // 将窗口引用置为空
        }

        popupDetailCounter++;
        // 创建一个新窗口
        popupDetail = window.open('URL2', '明细打印' + popupDetailCounter, 'width=600,height=600');

        // 将模板内容写入新窗口
        popupDetail.document.write("<h1>" +
            "<meta charset=\"UTF-8\">\n" +
            "    <meta name=\"viewport\"\n" +
            "          content=\"maximum-scale=1.0,minimum-scale=1.0,user-scalable=0,width=device-width,initial-scale=1.0\"/>\n" +
            "    <meta name=\"format-detection\" content=\"telephone=no, email=no, date=no, address=no\">\n" +
            "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n" +
            "    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">\n" +
            "    <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\"/>\n" +
            "    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge,chrome=1\">\n" +
            "    <meta name=\"format-detection\" content=\"telephone=no\"/>\n" +
            "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\"/>\n" +
            "    <meta content=\"black\" name=\"apple-mobile-web-app-status-bar-style\">\n" +
            "    <link href=\"/css/bksystem.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
            "    <link href=\"/font/iconfont.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
            "    <link href=\"/css/module.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
            "    <link href=\"/css/pages.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
            "    <title>打印模板</title>\n" +
            "    <script src=\"/js/jquery-1.9.1.min.js\" type=\"text/javascript\"></script>\n" +
            "    <script src=\"/js/jquery.nicescroll.js\" type=\"text/javascript\"></script>\n" +
            "    <script src=\"/js/HUpages.js\" type=\"text/javascript\"></script>\n" +
            "    <script src=\"/js/common.js\" type=\"text/javascript\"></script>" +
            "    <script src=\"https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js\"></script>" +
            "</h1></body>");
        popupDetail.document.write("<label class=\"margin\"><i class=\"iconfont\">物料号:" + $("#materialNumber").val() + "</i></label></br></br>" +
            "<label class=\"margin\"><i class=\"iconfont\">品名:" + $("#materialName").val() + "</i></label></br></br>" +
            "<label class=\"margin\"><i class=\"iconfont\">包号:" + $("#bagNumber").val() + "</i></label></br></br>" +
            "<label class=\"margin\"><i class=\"iconfont\">卷号:" + deepBlueRows[1].textContent + "</i></label></br></br>" +
            "<label class=\"margin\"><i class=\"iconfont\">米数:" + deepBlueRows[0].textContent + "</i></label></br></br>");
        popupDetail.document.write("<div id=\"qrcode\"></div>\n" +
            "    <script type=\"text/javascript\">\n" +
            "        // 准备要转换的文本\n" +
            "        var textToEncode = \"" + deepBlueRows[2].textContent + "\";\n" +
            "        // 获取要显示二维码的 DOM 元素\n" +
            "        var qrcodeDiv = document.getElementById(\"qrcode\");\n" +
            "        // 使用 qrcode-generator 库生成二维码\n" +
            "        var qrcode = new QRCode(qrcodeDiv, {\n" +
            "            text: textToEncode,\n" +
            "            width: 128,\n" +
            "            height: 128\n" +
            "        });\n" +
            "    </script>")
        popupDetail.document.write("</body></html>");

        // 关闭写入，触发打印
        popupDetail.document.close();

        popupDetail.onload = function () {
            popupDetail.print();
        };
    }
    else
    {
        alert("未选择行！");
    }
}

var popupAllDetail = null; // 用于存储当前弹出窗口的引用
var popupAllDetailCounter = 0;

function printAll() {
    if (popupAllDetail !== null && !popupAllDetail.closed) {
        popupAllDetail.close();
        popupAllDetail = null; // 将窗口引用置为空
    }
    // 使用 Decimal.js 库
    // Decimal.set({ precision: 4 }); // 设置精度为4位小数
    // var allMeter = new Decimal(0);
    var allMeter2 = 0;
    $("#table-body tr").each(function() {
        var meter = $(this).find("td:eq(0)").text();
        if (meter === "" || isNaN(parseFloat(meter))) {
            meter = "0";
        }
        allMeter2 += parseFloat(meter)
    });
        // allMeter = allMeter.plus(new Decimal(meter));
    // });
    popupAllDetailCounter++;
    // 创建一个新窗口
    popupAllDetail = window.open('URL3', '明细码单' + popupAllDetailCounter, 'width=600,height=600');

    // 将模板内容写入新窗口
    popupAllDetail.document.write("<h1>" +
        "<meta charset=\"UTF-8\">\n" +
        "    <meta name=\"viewport\"\n" +
        "          content=\"maximum-scale=1.0,minimum-scale=1.0,user-scalable=0,width=device-width,initial-scale=1.0\"/>\n" +
        "    <meta name=\"format-detection\" content=\"telephone=no, email=no, date=no, address=no\">\n" +
        "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n" +
        "    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">\n" +
        "    <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\"/>\n" +
        "    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge,chrome=1\">\n" +
        "    <meta name=\"format-detection\" content=\"telephone=no\"/>\n" +
        "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\"/>\n" +
        "    <meta content=\"black\" name=\"apple-mobile-web-app-status-bar-style\">\n" +
        "    <link href=\"/css/bksystem.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/font/iconfont.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/css/module.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/css/pages.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <title>打印模板</title>\n" +
        "    <script src=\"/js/jquery-1.9.1.min.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/jquery.nicescroll.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/HUpages.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/common.js\" type=\"text/javascript\"></script>" +
        "    <script src=\"/js/qrcode.min.js\" type=\"text/javascript\"></script>" +
        "    <script src=\"/js/qrcode.js\" type=\"text/javascript\"></script>" +
        // "    <script src=\"https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js\"></script>" +
        "</h1></body>");
    popupAllDetail.document.write(
        // "<style>" +
        // "@media print {" +
        // "    body {" +
        // "        width: 22cm; /* 设置页面宽度为22cm */" +
        // "        height: 14cm; /* 设置页面高度为14cm */" +
        // "    }" +
        // "}" +
        // "</style>" +
        "<div class=\"zbj\"> " +
        "<div class=\"align block\"style=\"margin-bottom: 20px;\"> " +
          "<br><label class=\"margin sizelabel\"><i class=\"iconfontSmall\">杭州万事利丝绸数码印花有限公司</i></label><br>" +
          "<label class=\"margin sizelabel\"><i class=\"iconfontSmall\">白坯进仓码单</i></label>" +
        "</div>" +
        "<div id='heji' style=\"position: absolute; top: 10px; right: 80px;\"> " +
        "<label class=\"margin\" style=\"font-size: 18px;\"><i class=\"iconfontSmall\" style=\"font-size: 18px;\">包号：" + $("#bagNumber").val() + "</i></label>" +
        "<br>" +
        "<label class=\"margin\" style=\"font-size: 18px;\"><i class=\"iconfontSmall\" style=\"font-size: 18px;\">合计：" + allMeter2.toFixed(2) + "</i></label>" +

        "</div>" +


        "<div class=\"block\">" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1 \">日期：" + $("#checkDate").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1 \">供应商：" + $("#supplier").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1 \">收料通知单号：" + $("#sourceBillNo").val() + "</i></label>" +
        "</div>"+
        "<div class=\"block\">" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1\">品号：" + $("#materialNumber").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1\">品名：" + $("#materialName").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1\">门幅：" + $("#doorWidth").val() + "</i></label>" +
        "</div>"+
        "<div class=\"page_content1 clearfix mb15 table-module\" style=\"overflow:auto;\">" +//
           "<table class=\"gallery table table_list table_striped table-bordered\">" +//
           "<thead>" +
              "<tr>" +
              "<th class=\"iconfontSmall\">卷号</th>" +
              "<th class=\"iconfontSmall\">数量</th>" +
              "<th class=\"iconfontSmall\">条码编号</th>" +
              "<th class=\"iconfontSmall\">条码</th>" +
              "<th class=\"iconfontSmall\">备注</th>" +
              "</tr>" +
           "</thead>" +
           "<tbody id=\"t-body\">" +
           "</tbody>" +
        "</table>" +
        "</div>"+
        "<label class=\"margin\"><i id=\"Meter\" class=\"iconfont\"></i></label>"+"</div>")



    popupAllDetail.document.write(
        "    <script type=\"text/javascript\">"+
        "    var tbody = document.getElementById(\"t-body\");");

    // var allMeter = new Decimal(0);
    // 遍历每一行
    $("#table-body tr").each(function() {
        var meter = $(this).find("td:eq(0)").text();
        console.log("meter:"+meter);
        // var newMeter =new Decimal(meter)
        // allMeter = allMeter.plus(newMeter);
        // allMeter = allMeter + Number(meter);
        var seq = $(this).find("td:eq(1)").text();
        var barCode = $(this).find("td:eq(2)").text();
        var note = $(this).find("td:eq(3)").text();

        popupAllDetail.document.write(
            "// 创建新行\n" +
            "var newRow"+seq+" = document.createElement(\"tr\");\n" +
            "newRow"+seq+".className = \"height30\";\n" +
            "// 创建新单元格并设置内容\n" +
            "var cell1"+seq+" = document.createElement(\"td\");\n" +
            "cell1"+seq+".textContent = \""+seq+"\";\n" +
            "newRow"+seq+".appendChild(cell1"+seq+");\n" +
            "var cell2"+seq+" = document.createElement(\"td\");\n" +
            "cell2"+seq+".textContent = \""+parseFloat(meter).toFixed(2)+"\";\n" +
            "newRow"+seq+".appendChild(cell2"+seq+");\n" +
            "var cell3"+seq+" = document.createElement(\"td\");\n" +
            "cell3"+seq+".textContent = \""+barCode+"\";\n" +
            "newRow"+seq+".appendChild(cell3"+seq+");\n" +
            "var cell4"+seq+" = document.createElement(\"td\");\n" +
            "cell4"+seq+".className = \"containerDown\"\n" +
            "var qrcode"+seq+" = new QRCode(cell4"+seq+", {\n" +
            "text: \""+barCode+"\",\n" +
            "width: 64,\n" +
            "height: 50\n" +
            "});\n" +
            "newRow"+seq+".appendChild(cell4"+seq+");\n" +
            "var cell5"+seq+" = document.createElement(\"td\");\n" +
            "cell5"+seq+".textContent = \""+note+"\";\n" +
            "newRow"+seq+".appendChild(cell5"+seq+");\n" +
            "// 将新行添加到tbody中\n" +
            "tbody.appendChild(newRow"+seq+");");
    });

    // var newDiv = popupAllDetail.document.createElement('div'); // 创建一个新的div元素
    // newDiv.textContent = '这是新添加的div'; // 设置div元素的文本内容
    // var parentElement = popupAllDetail.document.getElementById('heji');
    // parentElement.appendChild(newDiv); // 将新创建的div元素插入到父元素中
    popupAllDetail.document.write(
        // "    var meter = $(\"#Meter\");\n" +
        // "    meter.text(\"合计："+allMeter+"\");" +
        "    </script>")
    popupAllDetail.document.write("</body></html>");

    // 关闭写入，触发打印
    popupAllDetail.document.close();

    popupAllDetail.onload = function () {
        popupAllDetail.print();
    };
}


var popupAllDetailSource = null; // 用于存储当前弹出窗口的引用
var popupAllDetailSourceCounter = 0;
function printAllSource() {
    if (popupAllDetailSource !== null && !popupAllDetailSource.closed) {
        popupAllDetailSource.close();
        popupAllDetailSource = null; // 将窗口引用置为空
    }

    popupAllDetailSourceCounter++;
    // 创建一个新窗口
    popupAllDetailSource = window.open('URL4', '源单码单' + popupAllDetailSourceCounter, 'width=600,height=600');

    var companices="";
    // 将模板内容写入新窗口
    popupAllDetailSource.document.write("<h1>" +
        "<meta charset=\"UTF-8\">\n" +
        "    <meta name=\"viewport\"\n" +
        "          content=\"maximum-scale=1.0,minimum-scale=1.0,user-scalable=0,width=device-width,initial-scale=1.0\"/>\n" +
        "    <meta name=\"format-detection\" content=\"telephone=no, email=no, date=no, address=no\">\n" +
        "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n" +
        "    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">\n" +
        "    <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\"/>\n" +
        "    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge,chrome=1\">\n" +
        "    <meta name=\"format-detection\" content=\"telephone=no\"/>\n" +
        "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\"/>\n" +
        "    <meta content=\"black\" name=\"apple-mobile-web-app-status-bar-style\">\n" +
        "    <link href=\"/css/bksystem.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/font/iconfont.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/css/module.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <link href=\"/css/pages.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
        "    <title>打印模板</title>\n" +
        "    <script src=\"/js/jquery-1.9.1.min.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/jquery.nicescroll.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/HUpages.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/common.js\" type=\"text/javascript\"></script>" +
        "    <script src=\"/js/qrcode.min.js\" type=\"text/javascript\"></script>" +
        "    <script src=\"/js/qrcode.js\" type=\"text/javascript\"></script>" +
        //"    <script src=\"https://cdnjs.cloudflare.com/ajax/libs/decimal.js/10.3.1/decimal.min.js\"></script>" +
        //"    <script src=\"https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js\"></script>" +
        "</h1></body>");
    var sourceBillNo = $("#sourceBillNo").val();
    popupAllDetailSource.document.write(
        "<div class=\"align\"> " +
        // "<br><label class=\"margin sizelabel\"><i class=\"iconfontSmall\">杭州万事利丝绸数码印花有限公司</i></label><br>" +
        "<br><label class=\"margin sizelabel\"><i class=\"iconfontSmall\"  id=\"companices\">"+companices+"</i></label><br>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall\">白坯进仓汇总码单</i></label>" +
        "<div class=\"containerFlex block\">" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1\">日期：" + $("#checkDate").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1\">供应商：" + $("#supplier").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall1\">收料通知单号：" + sourceBillNo + "</i></label>" +
        "</div>"+

        "<div class=\"containerFlex block\">" +
        "<label class=\"margin sizelabel iconfontSmall1\">PH值：<i id=\"phvalue2\"></i></label>" +
        "<label class=\"margin sizelabel iconfontSmall1\">实测姆米数：<i  id=\"omvalue2\"></i></label>" +
        "<label class=\"margin sizelabel iconfontSmall1\">实测纬密：<i id=\"wmvalue2\"></i></label>" +
        "<label class=\"margin sizelabel iconfontSmall1\">实测门幅：<i  id=\"mfvalue2\"></i></label>" +
        "</div>"+

        "</div>"+
        "<div class=\"page_content clearfix mb15 table-module \" style=\"overflow:auto;\">" +
        "<table class=\"gallery table table_list table_striped table-bordered\">" +
        "<thead>" +
        "<tr>" +
        "<th>物料编码</th>" +
        "<th>品名</th>" +
        "<th>门幅</th>" +
        "<th>状态</th>" +
        "<th>米数</th>" +
        "<th>匹数</th>" +
        "</tr>" +
        "</thead>" +
        "<tbody id=\"t-body\">" +
        "</tbody>" +
        "</table>" +
        "<label class=\"margin\"><i id=\"Meter\" class=\"iconfont\"></i></label>" +
        "</div>")

    popupAllDetailSource.document.write(
        "    <script type=\"text/javascript\">"+
        "    var tbody = document.getElementById(\"t-body\");");

    // var allMeter = new Decimal(0);
    var allMeter2 = 0;
    //
    var value1="";
    var value2="";
    var value3="";
    var value4="";
    $.ajax({
        type: "get",
        url: "check/selectSourceCheckList",
        data: {
            param: sourceBillNo
        },
        success: function (data) {
            companices=(typeof data[0][10] === "string" ? data[0][10] : "");
            if (data.length > 0) {
                /*这个方法里是ajax发送请求成功之后执行的代码*/
                const groupedData = data.reduce((acc, item) => {
                    const key = item.slice(0, 4).join(',');//"万事利，条纹，140，A"
                    if (!acc[key]) {//如果没有就新增一个值跟item一样的数组，并数组最后面增加一个1
                        acc[key] = [...item, 1];
                    } else {
                        acc[key][4] += item[4];  //
                        acc[key][11] += 1;//给最后一个元素+1
                    }
                    return acc;
                }, {});

                Object.values(groupedData).forEach(function (eveData) {
                    var materialNumber = eveData[0];
                    var materialName = eveData[1];
                    var materialModel = eveData[2];
                    var policyQty = eveData[4];
                    allMeter2 += parseFloat(policyQty);
                    // var num = new Decimal(policyQty.toFixed(2));
                    // var num = parseFloat(policyQty);
                    // allMeter=allMeter.plus(num);
                    // allMeter = allMeter.plus(new Decimal(policyQty));
                    var seq = eveData[5];
                    var count = eveData[11];
                    if(eveData[6].trim()!==""){
                        value1=eveData[6];
                        value2=eveData[7];
                        value3=eveData[8];
                        value4=eveData[9];
                    }
                    var usePolicy = "";
                    switch (eveData[3]) {
                        case "A":
                            usePolicy = "接收";
                            break;
                        case "B":
                            usePolicy = "让步接收";
                            break;
                        case "C":
                            usePolicy = "返修";
                            break;
                        case "D":
                            usePolicy = "报废";
                            break;
                        case "E":
                            usePolicy = "挑选（全检）";
                            break;
                        case "F":
                            usePolicy = "判退";
                            break;
                        case "G":
                            usePolicy = "不良";
                            break;
                        case "H":
                            usePolicy = "料废";
                            break;
                        case "I":
                            usePolicy = "工废";
                            break;
                        case "J":
                            usePolicy = "返工";
                            break;
                        case "M":
                            usePolicy = "来料不良";
                            break;
                        case "N":
                            usePolicy = "作业不良";
                            break;
                        default:
                            usePolicy = "接收";
                    }
                    popupAllDetailSource.document.write(
                        "// 创建新行\n" +
                        "var newRow"+seq+" = document.createElement(\"tr\");\n" +
                        "newRow"+seq+".className = \"height30\";\n" +
                        "// 创建新单元格并设置内容\n" +
                        "var cell1"+seq+" = document.createElement(\"td\");\n" +
                        "cell1"+seq+".textContent = \""+materialNumber+"\";\n" +
                        "newRow"+seq+".appendChild(cell1"+seq+");\n" +
                        "var cell2"+seq+" = document.createElement(\"td\");\n" +
                        "cell2"+seq+".textContent = \""+materialName+"\";\n" +
                        "newRow"+seq+".appendChild(cell2"+seq+");\n" +
                        "var cell3"+seq+" = document.createElement(\"td\");\n" +
                        "cell3"+seq+".textContent = \""+materialModel+"\";\n" +
                        "newRow"+seq+".appendChild(cell3"+seq+");\n" +
                        "var cell4"+seq+" = document.createElement(\"td\");\n" +
                        "cell4"+seq+".textContent = \""+usePolicy+"\";\n" +
                        "newRow"+seq+".appendChild(cell4"+seq+");\n" +
                        "var cell5"+seq+" = document.createElement(\"td\");\n" +
                        // "cell5"+seq+".textContent = \""+new Decimal(policyQty).toNumber().toFixed(2)+"\";\n" +
                        "cell5"+seq+".textContent = \""+parseFloat(policyQty).toFixed(2)+"\";\n" +
                        "newRow"+seq+".appendChild(cell5"+seq+");\n" +
                        "var cell6"+seq+" = document.createElement(\"td\");\n" +
                        "cell6"+seq+".textContent = \""+count+"\";\n" +
                        "newRow"+seq+".appendChild(cell6"+seq+");\n" +
                        "// 将新行添加到tbody中\n" +
                        "tbody.appendChild(newRow"+seq+");");

                });
                // console.log("allMeter:"+allMeter);
                popupAllDetailSource.document.write(

                    "    var meter = $(\"#Meter\");\n" +
                    "    meter.text(\"合计："+allMeter2.toFixed(2)+"\");" +

                    "    $(\"#phvalue2\").text("+value1+");" +
                    "    $(\"#omvalue2\").text("+value2+");" +
                    "    $(\"#wmvalue2\").text("+value3+");" +
                    "    $(\"#mfvalue2\").text("+value4+");" +
                    "$(\"#companices\").text(\"" + companices + "\");" +
                    // "    var meter = $(\"#Meter\");\n" +
                    // "    meter.text(\"合计："+Math.floor(allMeter * 100) / 100+"\");" +
                    "    </script>")
                popupAllDetailSource.document.write("</body></html>");

                // 关闭写入，触发打印
                popupAllDetailSource.document.close();
                popupAllDetailSource.print();
                // popupAllDetailSource.onload = function () {
                //     popupAllDetailSource.print();
                // };
            } else {
                popupAllDetailSource.alert("收料通知单不存在！");
            }
        },
        error: function (msg) {
            popupAllDetailSource.alert("ajax连接异常：" + msg);
        }
    });



}

$(function () {
    //内页框架结构编辑
    $("#situation").Hupage({
        slide: '#breadcrumb',
        padding: 15,
        menuModule: '#bk-con-menu', //菜单模块
        // menuModule2: '#bk-con-menu2', //菜单模块
        menuPosition:'left',
        // menuPosition2:'right',
        pagecontent: '.page_content',//自定义属性
        operation: '.operation',//自定义属性
        scrollbar: function (e) {
            e.niceScroll({
                cursorcolor: "#dddddd",
                cursoropacitymax: 1,
                touchbehavior: false,
                cursorwidth: "3px",
                cursorborder: "0",
                cursorborderradius: "3px",
            });
        },
        expand: function (thisBox, settings) {
            var pc = "";
            $(settings.pagecontent).css("margin-bottom") != null ? pc = parseInt($(settings.pagecontent).css("margin-bottom").replace("px", "")) : '';
            $(settings.pagecontent).css({height: $(window).height() - $(settings.operation).outerHeight() - pc - (settings.padding * 2)})
            settings.scrollbar($(settings.slide) && $(settings.pagecontent));
        }//自定义方法
    });
});
