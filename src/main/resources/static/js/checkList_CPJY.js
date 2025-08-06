
// var numericInput = document.getElementById("numericInput");
// var virtualKeyboard = document.getElementById("virtualKeyboard");
// var editableTable = document.getElementById("editable-table");
var tbody = document.getElementById("table-body");
var subTbody = document.getElementById("sub-table-body");
var addRow = document.getElementById("addRow");//新增卷
var deleteRow = document.getElementById("deleteRow");//删除卷
var killRow = document.getElementById("killRow");//结束卷
var fdata;
var OperNumber;

var xsy="";
var ywbm="";
var kh="";
var ck="";
var supplierNumber = "";


var code = "";
var upstreamNumber = "";
var scddhNumber = "";
var orgNumber = "";
var unitNumber = "";
var billTypeNumber = "";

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

var valitatorFlag=true;


// 获取标签页元素
var tab1 = document.getElementById("tab1");
var tab2 = document.getElementById("tab2");
var xzjy = document.getElementById("xzjy");

// 获取内容区域元素
var mainTable = document.getElementById("mainTable");
var subTable = document.getElementById("subTable");

var actualValueMeth = document.getElementById("actualValue");
var pcsNumMeth = document.getElementById("pcsNum");

var jytpye = document.getElementById("jytpye");//检验类型

$('#table-body').on('DOMSubtreeModified', function() {
    calculateSum();
});

function focusBarCode() {
    document.getElementById("barCode").focus();
}
function calculateSum() {
    var tableBody = document.getElementById("table-body");

    // 获取所有行
    var rows = tableBody.getElementsByTagName("tr");

    // 遍历行并进行求和
    var allMeter = new Decimal(0);
    for (var i = 0; i < rows.length; i++) {
        // 获取当前行的第一个单元格的值
        // var cellValue = parseFloat(rows[i].getElementsByTagName("td")[0].textContent);
        var testvalue=rows[i].getElementsByTagName("td")[0];
        var cellValue = parseFloat(testvalue.textContent);

        // 判断单元格的值是否为有效数字，如果是则进行求和
        if (!isNaN(cellValue)) {
            allMeter = allMeter.plus(cellValue);
        }
    }
    $("#total").text(allMeter);

    // 初始时计算总行数并显示
    $('#totalRow').text($('#table-body tr').length);

}

$(document).ready(function () {
    // 表格点击事件
    $("#mainTable").on("click", "td", function () {
        var clickedCells = document.getElementsByClassName("clicked");
        let beforevalue = clickedCells[2].textContent;
        console.log("beforevalue:"+beforevalue)
        // 判断是否是“返修”，并锁定下拉框
        if (beforevalue.includes("repair")) {
            $("#isPass").prop("disabled", true);
        } else {
            $("#isPass").prop("disabled", false);
        }
    });
});

var previousValue1="";
$("#isPass").on("change", function(event) {//jquery的监听
    var tflx=document.getElementById('dropType').value
    console.log(tflx)
    // if(tflx==='委外') {
        var selectedOption = $(this).val(); // 获取选择的选项值
        var clickedCells = document.getElementsByClassName("clicked");
    let beforevalue = clickedCells[2].textContent;//改变前的值

    // console.log("previousValue1:"+previousValue1)
    // console.log("selectedOption:"+selectedOption)
    //     if (previousValue1 != "" && selectedOption === "返修") {
    //         alert("返修数据请先删除再新增卷!");
    //         $("#isPass").val("返修");// 是设置该下拉框的值为 "返修"
    //         var previousValue = "";
    //     }
    console.log("selectedOption:"+selectedOption)
    console.log("beforevalue:"+beforevalue)
        if (selectedOption.includes("返修")) {
            $("#isPass").prop("disabled", true);
        } else {
            $("#isPass").prop("disabled", false);
        }
        previousValue1 = "";
        if (selectedOption === "返修" && clickedCells.length > 0) {
            previousValue1 = clickedCells[2].textContent;
            $(clickedCells[1]).text(""); // 将第2个单元格的文本内容设置为空字符串
            var rows = document.getElementById("table-body").rows;
            var codeValues = [];
            for (var i = 0; i < rows.length; i++) {
                var cells = rows[i].cells;//使用 cells 属性获取当前行的所有单元格
                if (cells.length > 2) { // 判断单元格数量是否足够
                    var seq = cells[2].textContent.trim(); // 取出第2列（从0开始）的单元格的文本内容
                    if (seq) { // 如果单元格的值不为空，则将其添加到数组中
                        codeValues.push(seq);
                    }
                }
            }
            var a = "repair1";
            var maxRepairNumber = 0;
            var hasRepair = false;
            for (var i = 0; i < codeValues.length; i++) {
                if (codeValues[i].includes("repair")) {
                    hasRepair = true;
                    var repairNumber = parseInt(codeValues[i].match(/\d+$/)[0]);//提取出最后一个数字
                    if (repairNumber > maxRepairNumber) {
                        maxRepairNumber = repairNumber;
                    }
                }
            }
            if (hasRepair) {
                a = "repair" + (maxRepairNumber + 1);
            }

            $(clickedCells[2]).text(a); // 将第3个单元格的文本内容设置为返修类型的条形码
            var subrows = document.getElementById("sub-table-body").rows;
            for (var i = 0; i < subrows.length; i++) {
                var tabContentCell = subrows[i].querySelector(".tab-content")
                if (tabContentCell.innerText === beforevalue) {
                    tabContentCell.innerText = a;
                }
            }

        }

        
    // }
    // }else{
    //     var dataBody = document.getElementById("table-body");
    //     var lastRow = dataBody.rows[dataBody.rows.length - 1];
    //     var seq = lastRow.cells[1].textContent;
    //     if (seq!==""){
    //         $(clickedCells[1]).text(parseInt(seq) + 1);
    //         var barCode = document.getElementById("barCode");
    //         $(clickedCells[2]).text(barCode.textContent + "-" + (parseInt(seq) + 1).toString());
    //     }
    // }
});

//给实测值赋值的时候同时给米数赋值
actualValueMeth.addEventListener("input", function() {
        var value = actualValueMeth.value;
        var clickedCells = document.getElementsByClassName("clicked");
        if (clickedCells.length > 0) {
            clickedCells[0].textContent = value; // 或者使用 clickedCells[0].innerHTML = value;
        }
  });

//给实测值赋值的时候同时给米数赋值
pcsNumMeth.addEventListener("input", function() {
      var value = pcsNumMeth.value;
      var clickedCells = document.getElementsByClassName("clicked");
      if (clickedCells.length > 0) {
          clickedCells[3].textContent = value; // 或者使用 clickedCells[0].innerHTML = value;
      }
});


//tbody.addEventListener('click', function(event) {
//    var div = document.getElementById('disable1');
//        div.style.opacity = '1';  // 恢复透明度为100%
//        div.style.pointerEvents = 'auto';  // 启用鼠标事件
//    var div2 = document.getElementById('disable2');
//        div2.style.opacity = '1';  // 恢复透明度为100%
//        div2.style.pointerEvents = 'auto';  // 启用鼠标事件
//});

// 点击标签页1，显示主表信息，隐藏子表信息
tab1.addEventListener("click", function() {
    subTable.classList.add("tab-content");
    mainTable.classList.remove("tab-content");
    var clickedRow = $(".clicked").eq(0);
    if (clickedRow.length > 0) {
        // 滚动到该行
        clickedRow[0].scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    }
    // // 将滚动条滚动到表格最后一行
    // var tableBody = document.getElementById("table-body");
    //
    // var selectedRow = document.querySelector(".clicked");
    // var selectedRowOffsetTop = selectedRow.offsetTop; // 选中行距离其父元素顶部的距离
    // var selectedRowHeight = selectedRow.offsetHeight; // 选中行的高度
    // // 如果 table-body 是选中行的祖先元素，则选中行在 table-body 中的位置为选中行距离 table-body 顶部的距离
    // var selectedRowPositionInTableBody = selectedRowOffsetTop - tableBody.offsetTop;
    // // 如果需要考虑滚动条的位置，可以再减去滚动条滚动的距离
    // var scrollTop = tableBody.scrollTop;
    // // 最终选中行在 table-body 中的位置为选中行距离 table-body 顶部的距离减去滚动条滚动的距离
    // var selectedRowPositionWithScroll = selectedRowPositionInTableBody - scrollTop;
    //
    // tableBody.scrollIntoView({ behavior: "auto", block: "end", inline: "nearest" });
    // setTimeout(function() {
    //     var maxheight= tableBody.scrollHeight;
    //     // tableBody.scrollTop=maxheight;
    //     tableBody.scrollTop=selectedRowPositionWithScroll;
    //
    //     tableBody = document.getElementById("table-body")
    // }, 0);


});

// 点击标签页2，显示子表信息，隐藏主表信息
tab2.addEventListener("click", function() {
    mainTable.classList.add("tab-content");
    subTable.classList.remove("tab-content");
    // var deepBlueRows = document.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
    // var rows = subTable.getElementsByTagName("tr");
    // for (var i = 0; i < rows.length; i++) {
    //     var cells = rows[i].getElementsByTagName("td");
    //     var cell = cells[7];
    //     if (cell.textContent !== deepBlueRows[2].textContent) {
    //         rows[i].style.display = "none"; // 隐藏符合条件的行
    //     }
    // }
});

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

function selectBarCode(){//获取条形码信息
    $('#myButton').prop('disabled', false).removeClass('disabled');
    $('#addRow').prop('disabled', false).removeClass('disabled');
    $('#killRow').prop('disabled', false).removeClass('disabled');
    $('#deleteRow').prop('disabled', false).removeClass('disabled');
    valitatorFlag=true;
    var currentDate = new Date();

// 获取年、月、日、时、分、秒
    var year = currentDate.getFullYear();
    var month = ('0' + (currentDate.getMonth() + 1)).slice(-2); // 注意月份从0开始，需要加1
    var day = ('0' + currentDate.getDate()).slice(-2);
    var hours = ('0' + currentDate.getHours()).slice(-2);
    var minutes = ('0' + currentDate.getMinutes()).slice(-2);
    var seconds = ('0' + currentDate.getSeconds()).slice(-2);

// 格式化时间字符串
    fdata = year + '-' + month + '-' + day + 'T' + hours + ':' + minutes + ':' + seconds;

    $("#isPass").val("合格");
    $("#checkNumber").val("");
    $("#checkBillNumber").val("");
    $("#materialNumber").val("");
    $("#materialName").val("");
    $("#doorWidth").val("");
    $("#flNumber").val("");
    $("#color").val("");
    $("#gangNumber").val("");
    $("#salOrderBillNo").val("");

    $("#difficulty").val("一级");

    $("#actualValue").val("");
    $("#doorWidthAll1").val("");
    $("#doorWidthAll2").val("");
    $("#doorWidthAll3").val("");
    $("#pcsNum").val("");
    $("#doorWidthAvailable1").val("");
    $("#doorWidthAvailable2").val("");
    $("#doorWidthAvailable3").val("");
    $("#textValue").val("");
    $("#isAndExample").prop("checked", false);
    $("#andExample").val("");
    $("#isJNBZC").prop("checked", false);
    $("#JNBZC").val("");
    $("#isJNTWC").prop("checked", false);
    $("#JNTWC").val("");
    $("#remark").val("");
    $("#flNote").val("");



    upstreamNumber = "";
    scddhNumber = "";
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
    OperNumber = "";
    // flog1="";
    // flog2="";
    // flog3="";

    $("#table-body").empty();
    $("#sub-table-body").empty();

    var barCode = document.getElementById("barCode");
    var dropType = document.getElementById("dropType");

    if(barCode.value !== "" && dropType.value === "委外") {
        $.ajax({
            type: "get",
            url: "check/recev",
            data: {
                param: barCode.value
            },
            success: function (data) {
                if (data.length > 0) {
                    /*这个方法里是ajax发送请求成功之后执行的代码*/
                    showData1(data);
                    code = barCode.value;
                } else {
                    alert("该条码不存在！");
                }
            },
            error: function (msg) {
                alert("ajax连接异常：" + msg);
            }
        });
    }else if(barCode.value !== "" && dropType.value === "自制"){
        var flag = false;
        var flag2 = false;
        $.ajax({
            type: "get",
            url: "check/gxjhdata",
            data: {
                param: barCode.value
            },

            success: function (data) {
                if (data.length > 0) {
                    console.log("data:"+data[0][0]);

                    //0.工序号1.花号2.花型描述3.物料编码4.物料名称5.规格型号6.计划跟踪号
                    $("#materialNumber").val(data[0][3]);//物料编码
                    $("#materialName").val(data[0][4]);//物料名称
                    $("#doorWidth").val(data[0][5]);//规格型号
                    $("#flNumber").val(data[0][1]);// 花号
                    $("#flNote").val(data[0][2]);//花型描述
                    $("#salOrderBillNo").val(data[0][6]);//计划跟踪号

                    OperNumber=data[0][0]//工序计划单号
                    xsy=data[0][7]//7业务员编码
                    ywbm=data[0][8]//8业务部门
                    kh=data[0][9]//9客户
                    scddhNumber=data[0][10]
                    var hbxd = data[0][11]; // 汇报选单数量

                    if (hbxd == 0) {
                        // 如果 hbxd 等于 0，不执行后续的代码
                        xzjy.click();
                        alert("末道序未完工无检验数据！");
                        calculateSum();
                        return;
                    }

                    $.ajax({
                        type: "get",
                        url: "check/gxhbdata",
                        data: {
                            // param: "10",
                            param: data[0][0],
                            barcode: barCode.value
                        },
                        success: function (data2) {

                            if (data2.length > 0) {
                                /*这个方法里是ajax发送请求成功之后执行的代码*/
                                console.log("data2:"+data2[0]);
                                showData2(data2);

                                calculateSum();
                            } else {
                                flag=true;
                                xzjy.click();
                                alert("已全部检验完成！");

                            }
                        },
                        error: function (msg2) {
                            alert("ajax连接异常：" + msg2);
                        }
                    });

                    code = barCode.value;
                // } else {
                //     alert("没有要检验的单据！");
                }else {
                    flag2=true;
                }
            },
            error: function (msg) {
                alert("ajax连接异常：" + msg);
            }
        });
        //返修序列
        $.ajax({
            type: "get",
            url: "check/gxjhdata2",
            data: {
                param: barCode.value
            },

            success: function (data) {
                if (data.length > 0) {
                    console.log("data:"+data[0][0]);
                    //0.工序号1.花号2.花型描述3.物料编码4.物料名称5.规格型号6.计划跟踪号
                    $("#materialNumber").val(data[0][3]);//物料编码
                    $("#materialName").val(data[0][4]);//物料名称
                    $("#doorWidth").val(data[0][5]);//规格型号
                    $("#flNumber").val(data[0][1]);// 花号
                    $("#flNote").val(data[0][2]);//花型描述
                    $("#salOrderBillNo").val(data[0][6]);//计划跟踪号

                    OperNumber=data[0][0]//工序计划单号
                    xsy=data[0][7]//7业务员编码
                    ywbm=data[0][8]//8业务部门
                    kh=data[0][9]//9客户
                    scddhNumber=data[0][10]

                    $.ajax({
                        type: "get",
                        url: "check/gxhbdata2",
                        data: {
                            // param: "10",
                            param: data[0][0],
                            barcode: barCode.value
                        },
                        success: function (data2) {
                            if (data2.length > 0) {
                                /*这个方法里是ajax发送请求成功之后执行的代码*/
                                console.log("data2:"+data2[0]);
                                showData2(data2);

                                calculateSum();
                            }else {
                                if(flag){
                                    alert("未查到对应的工序汇报！");
                                }
                            }
                        },
                        error: function (msg2) {
                            alert("ajax连接异常：" + msg2);
                        }
                    });

                    code = barCode.value;
                // } else {
                //     alert("没有要检验的单据！");
                }else {
                    if(flag2){
                        alert("没有要检验的单据！");
                    }
                }
            },
            error: function (msg) {
                alert("ajax连接异常：" + msg);
            }
        });


    }
    calculateSum();
}
function showData1(data) {

    $("#checkNumber").val("自动生成");

    $("#materialNumber").val(data[0][2]);
    $("#materialName").val(data[0][3]);

    $("#doorWidth").val(data[0][5]);
    upstreamNumber = data[0][0];
    orgNumber = data[0][6];
    unitNumber = data[0][7];
    billTypeNumber = data[0][8];
    supplierNumber = data[0][9];//供应商编码
    auxPropId = data[0][10];
    lotNumber = data[0][11];
    extAuxUnitNumber = data[0][12];
    qty6 = data[0][13];
    baseUnitNumber = data[0][14];
    actReceiveQty = data[0][15];
    receiveFid = data[0][16];
    receiveFEntryId = data[0][17];
    $("#salOrderBillNo").val(data[0][20]);
    $("#color").val(data[0][19]);
    //21业务员22业务部门23仓库
    xsy=data[0][21];
    ywbm=data[0][22];
    ck=data[0][23];


}
function showData2(data) {

    $("#checkNumber").val("自动生成");
    // $("#materialNumber").val(data[0][1]);//物料编码
    // $("#materialName").val(data[0][2]);//物料名称
    // $("#doorWidth").val(data[0][3]);//规格型号
    // $("#flNumber").val(data[0][4]);// 花号
    // $("#flNote").val(data[0][5]);//花型描述
    // $("#salOrderBillNo").val(data[0][6]);//销售订单号
    $("#actualValue").val(data[0][10]);//完工数量
    // $("#color").val(data[0][3]);//辅助属性

    receiveFid=data[0][8];//表单id
    receiveFEntryId=data[0][9];//第一行的分录id
    orgNumber=data[0][12];//组织
    unitNumber = data[0][15];
    lotNumber = data[0][16];


    data.forEach(function (eveData) {
        // if(eveData[13]>eveData[14]){//(初始待送检数量-检验选单数) >0
        if(eveData[13]<eveData[14]){//(初始待送检数量-检验选单数) >0
                 alert("检验选单数大于初始待送检数量");
            }else{
            var rowSeq='1';
            var dataBody = $('#table-body tr').length;
            console.log("ceshi:"+dataBody)
            if (dataBody !== 0) {
                var rowData = $('#table-body tr:eq(' + (dataBody - 1) + ')'); // 注意这里使用的是 dataBody - 1
                rowSeq=(parseInt($(rowData).find('td').eq(1).text()) + 1).toString()

            }

            var newRow = tbody.insertRow();

            newRow.addEventListener("mouseenter", function () {
                this.style.backgroundColor = 'lightblue'; // 鼠标悬停时的颜色
            });
            newRow.addEventListener("mouseleave", function () {
                this.style.backgroundColor = 'initial'; // 恢复默认颜色
            });

            var newCell = newRow.insertCell();
            newCell.id = "mishu";
            newCell.contentEditable = "true";
            newCell.textContent = eveData[10];

            var newCell2 = newRow.insertCell();
            newCell2.id = "juanhao";
            // newCell2.textContent=rowSeq
            newCell2.contentEditable = "true";
            newCell2.textContent=eveData[18];




            var newCell3 = newRow.insertCell();
            newCell3.textContent = eveData[7];
            newCell3.id = "qrcode";
            var newCell4 = newRow.insertCell();
            newCell4.id = "mianliaowarn";
            newCell4.contentEditable = "true";

            var newCell5 = newRow.insertCell();
            newCell5.textContent = eveData[10];
            newCell5.id = "actualValue_th";
            newCell5.className = "tab-content";//实测值

            var newCell6 = newRow.insertCell();
            newCell6.textContent = "";
            newCell6.id = "pcsNum_th";
            newCell6.className = "tab-content";//份数


            var newCell7 = newRow.insertCell();
            newCell7.textContent = "";
            newCell7.id = "textValue_th";
            newCell7.className = "tab-content";//纬弓/纬斜高度

            var newCell8 = newRow.insertCell();
            newCell8.textContent = "";
            newCell8.id = "doorWidthAll1_th";
            newCell8.className = "tab-content";//全门幅1

            var newCell9 = newRow.insertCell();
            newCell9.textContent = "";
            newCell9.id = "doorWidthAll2_th";
            newCell9.className = "tab-content";//全门幅2

            var newCell10 = newRow.insertCell();
            newCell10.textContent = "";
            newCell10.id = "doorWidthAll3_th";
            newCell10.className = "tab-content";//全门幅3

            var newCell11 = newRow.insertCell();
            newCell11.textContent = "";
            newCell11.id = "doorWidthAvailable1_th";
            newCell11.className = "tab-content";//有效门幅1

            var newCell12 = newRow.insertCell();
            newCell12.textContent = "";
            newCell12.id = "doorWidthAvailable2_th";
            newCell12.className = "tab-content";//有效门幅2

            var newCell13 = newRow.insertCell();
            newCell13.textContent = "";
            newCell13.id = "doorWidthAvailable3_th";
            newCell13.className = "tab-content";//有效门幅3

            var newCell14 = newRow.insertCell();
            newCell14.textContent = "";
            newCell14.id = "remark_th";
            // newCell14.className = "tab-content";//备注

            var newCell15 = newRow.insertCell();
            newCell15.textContent = "";
            newCell15.id = "isPass_th";
            newCell15.className = "tab-content";//卷合格判定
            newCell15.textContent = "合格";

            var newCell16 = newRow.insertCell();
            // if (eveData[15]==="符合"){
            //     newCell16.textContent = true;
            // }
            newCell16.id = "isAndExample_th";
            newCell16.className = "tab-content";//与参考样 符合/不符合
            // newCell16.textContent = false; // 设置复选框为未勾选状态

            var newCell17 = newRow.insertCell();
            newCell17.textContent = "";
            newCell17.id = "andExample_th";
            newCell17.className = "tab-content";//与参考样值

            var newCell18 = newRow.insertCell();
            newCell18.id = "isJNBZC_th";
            newCell18.className = "tab-content";//卷内边中差 符合/不符合
            newCell18.textContent = "";
            // newCell18.textContent = false; // 设置复选框为未勾选状态

            var newCell19 = newRow.insertCell();
            newCell19.textContent = "";
            newCell19.id = "JNBZC_th";
            newCell19.className = "tab-content";//卷内边中差值

            var newCell20 = newRow.insertCell();
            // if (eveData[19]==="符合"){
            //     newCell20.textContent = true;
            // }
            newCell20.id = "isJNTWC_th";
            newCell20.textContent = "";
            newCell20.className = "tab-content";//卷内边尾差 符合/不符合
            // newCell20.textContent = false; // 设置复选框为未勾选状态

            var newCell21 = newRow.insertCell();
            newCell21.textContent = "";
            newCell21.id = "JNTWC_th";
            newCell21.className = "tab-content";//卷内边尾差值

            var newCell22 = newRow.insertCell();
            newCell22.textContent = eveData[9];
            newCell22.id = "Fentryid";
            newCell22.className = "tab-content";//分录id

            var newCell23 = newRow.insertCell();
            newCell23.textContent = eveData[10];
            newCell23.id = "FFinishQty";
            newCell23.className = "tab-content";//完工数量

            var newCell24 = newRow.insertCell();
            newCell24.textContent = eveData[11];
            newCell24.id = "FAuxPropId";
            newCell24.className = "tab-content";//辅助属性id


            newCell.addEventListener("click", cellsClick);
            newCell2.addEventListener("click", cellsClick);
            newCell3.addEventListener("click", cellsClick);
            newCell4.addEventListener("click", cellsClick);
            newCell14.addEventListener("click", cellsClick);
            function cellsClick(){
                const disable1 = $("#disable1");//jquery写法 id选择器
                disable1.find("input, textarea, select").prop("disabled", false); // 禁用 disable1 内的所有表单元素 如 input、textarea、select 等
                const disable2 = $("#disable2");
                disable2.find("input, textarea, select").prop("disabled", false);

                resetTableColors();// 取消其他行的深蓝色
                //标记点击行的数据添加深蓝色
                addClickedClass(newCell, newCell2, newCell3, newCell4, newCell5, newCell6,
                    newCell7, newCell8, newCell9, newCell10, newCell11, newCell12, newCell13,
                    newCell14, newCell15, newCell16, newCell17, newCell18, newCell19, newCell20, newCell21,newCell22,newCell23,newCell24);//给界面绑定值
                getValueTh(newCell5, newCell6,
                    newCell7, newCell8, newCell9, newCell10, newCell11, newCell12, newCell13,
                    newCell14, newCell15, newCell16, newCell17, newCell18, newCell19, newCell20, newCell21,newCell22,newCell23,newCell24);
                cssNuber=newCell3.textContent;//获取选中行的二维码号

                $("#sub-table-body tr").each(function() {
                    if($(this).find("td:eq(6)").text() === cssNuber){
                        $(this).show();
                    }else
                    {
                        $(this).hide();
                    }
                });

            }


            newCell.addEventListener("focus", function () {
                setNumberInput(this);
            });
            newCell4.addEventListener("focus", function () {
                setNumberInput(this);
            });



            function getValueTh() {//arguments就是形参 这里arguments[0]指cell5实测值

                $("#actualValue").val(arguments[0].textContent);
                $("#pcsNum").val(arguments[1].textContent);
                $("#textValue").val(arguments[2].textContent);
                $("#doorWidthAll1").val(arguments[3].textContent);
                $("#doorWidthAll2").val(arguments[4].textContent);
                $("#doorWidthAll3").val(arguments[5].textContent);
                $("#doorWidthAvailable1").val(arguments[6].textContent);
                $("#doorWidthAvailable2").val(arguments[7].textContent);
                $("#doorWidthAvailable3").val(arguments[8].textContent);
                $("#remark").val(arguments[9].textContent);
                $("#isPass").val(arguments[10].textContent);
                // var isAndExample = document.getElementById('isAndExample');
                // isAndExample.checked = arguments[11].textContent;

                $("#isAndExample").prop("checked", arguments[11].textContent === "true");
                $("#andExample").val(arguments[12].textContent);
                // var isJNBZC = document.getElementById('isJNBZC');
                // isJNBZC.checked = arguments[13].textContent;
                $("#isJNBZC").prop("checked", arguments[13].textContent === "true");
                $("#JNBZC").val(arguments[14].textContent);
                // var isJNTWC = document.getElementById('isJNTWC');
                // isJNTWC.checked = arguments[15].textContent;
                $("#isJNTWC").prop("checked", arguments[15].textContent === "true");
                $("#JNTWC").val(arguments[16].textContent);
            }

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

            function addClickedClass() {//arguments就是形参，是刚刚addClickedClass标记的值
                for (var i = 0; i < arguments.length; i++) {
                    arguments[i].classList.add('clicked'); // 单击时添加深蓝色
                }
            }
        }
    });
}

//    orgNumber = data[0][6];
//    unitNumber = data[0][7];
//    billTypeNumber = data[0][8];
//    supplierNumber = data[0][9];
//    auxPropId = data[0][10];
//    lotNumber = data[0][11];
//    extAuxUnitNumber = data[0][12];
//    qty6 = data[0][13];
//    baseUnitNumber = data[0][14];
//    actReceiveQty = data[0][15];
//    receiveFid = data[0][16];
//    receiveFEntryId = data[0][17];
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

var isClick = true;
function saveCheckList(){//提交校验
    var isSaveValidate=true;
    var checkNumberElement = document.getElementById("checkNumber").value;console.log(checkNumberElement);
    if($('#dropType').val() === "自制" && valitatorFlag) {
        var tableRows = document.querySelectorAll("#table-body tr");

        for (var i = 0; i < tableRows.length; i++) {
            var mishuElement = tableRows[i].querySelector("#mishu");
            if (mishuElement) {
                var backgroundColor = window.getComputedStyle(mishuElement).getPropertyValue('background-color');
                if (backgroundColor !== 'rgba(38, 255, 0, 0.53)') {
                    isSaveValidate=false;
                    alert("请检查所有卷是否检验");
                    $('#myButton').prop('disabled', false).removeClass('disabled');
                    $('#addRow').prop('disabled', false).removeClass('disabled');
                    $('#killRow').prop('disabled', false).removeClass('disabled');
                    $('#deleteRow').prop('disabled', false).removeClass('disabled');
                    break;
                }
            }
        }
    }



    if(isClick) {
        //定时器
        isClick = false;
        setTimeout(function() {
            isClick = true;
        }, 5000);//5秒内不能重复点击
    }else{
        alert("请不要短时间内重复点击按钮")
        return;
    }


    var barCode = document.getElementById("barCode");
    var checkListArray = [];
    var checkListCdArray = [];
    // 遍历每一行
    var flagmi=true;


    // 获取所有的 tr 元素
    const subrows = document.querySelectorAll('#sub-table-body tr');

// 创建一个对象来存储编码和对应的数量
    const codeCounts = {};

    subrows.forEach(subrow => {
        // 获取当前行的 tab-content 单元格
        const tabContentCell = subrow.querySelector('.tab-content');

        // 检查是否存在 tab-content 单元格
        if (tabContentCell) {
            const code = tabContentCell.textContent.trim();

            // 如果编码已经存在于对象中，则计数加 1；否则初始化为 1
            if (codeCounts[code]) {
                codeCounts[code]++;
            } else {
                codeCounts[code] = 1;
            }
        }
    });

    for (const [code, count] of Object.entries(codeCounts)) {
        console.log(`编码 ${code}: ${count} 行`);
        // 判断是否大于 40
        if (count > 40) {
                alert("疵点总数量不能超过40个！")
                return;
        }
    }


    // var rowCount = $("#sub-table-body tr").length;
    // if (rowCount>40){
    //     alert("疵点总数量不能超过40个！")
    //     return;
    // }
    $("#table-body tr").each(function() {//table-body表单的分录行tr
        var meter = $(this).find("td:eq(0)").text();//第一个字段
        var seq = $(this).find("td:eq(1)").text();
        var barCode = $(this).find("td:eq(2)").text();
        var note = $(this).find("td:eq(3)").text();
        actualValue_th= $(this).find("td:eq(4)").text();//实测值
        if (actualValue_th===""){
            alert("米数不能为空");
            flagmi=false;

            return;
        }
        pcsNum_th= $(this).find("td:eq(5)").text();//份数
        textValue_th= $(this).find("td:eq(6)").text();//纬弓/纬斜高度
        doorWidthAll1_th= $(this).find("td:eq(7)").text();//全门幅1
        doorWidthAll2_th= $(this).find("td:eq(8)").text();//全门幅2
        doorWidthAll3_th= $(this).find("td:eq(9)").text();//全门幅3
        doorWidthAvailable1_th= $(this).find("td:eq(10)").text();//有效门幅1
        doorWidthAvailable2_th= $(this).find("td:eq(11)").text();//有效门幅2
        doorWidthAvailable3_th= $(this).find("td:eq(12)").text();//有效门幅3
        remark_th= $(this).find("td:eq(13)").text();//备注
        isPass_th= $(this).find("td:eq(14)").text();//卷合格判定
        isAndExample_th= $(this).find("td:eq(15)").text();//是否与参考样
        andExample_th= $(this).find("td:eq(16)").text();//与参考样
        isJNBZC_th= $(this).find("td:eq(17)").text();//是否卷内边中差
        JNBZC_th= $(this).find("td:eq(18)").text();//卷内边中差
        isJNTWC_th= $(this).find("td:eq(19)").text();//是否卷内头尾差
        JNTWC_th= $(this).find("td:eq(20)").text();//卷内头尾差

        // FentryId= $(this).find("td:eq(21)").text();//工序的分录id


        if($('#dropType').val() === "委外") {
            FentryId=receiveFEntryId;//工序的分录id
        }else{

            FentryId= $(this).find("td:eq(21)").text();//工序的分录id
        }
        // FFinishQty= $(this).find("td:eq(22)").text();//完工数量
        // FAuxPropId= $(this).find("td:eq(23)").text();//辅助属性
        FAuxPropId=$("#color").val()

        checkListArray.push({
            meter: meter,
            seq: seq,
            barCode: barCode,
            note: note,

            actualValue_th: actualValue_th,
            pcsNum_th: pcsNum_th,
            actualValue_th: actualValue_th,
            textValue_th: textValue_th,
            doorWidthAll1_th: doorWidthAll1_th,
            doorWidthAll2_th: doorWidthAll2_th,
            doorWidthAll3_th: doorWidthAll3_th,
            doorWidthAvailable1_th: doorWidthAvailable1_th,
            doorWidthAvailable2_th: doorWidthAvailable2_th,
            doorWidthAvailable3_th: doorWidthAvailable3_th,
            remark_th: remark_th,
            isPass_th: isPass_th,
            isAndExample_th: isAndExample_th,
            andExample_th: andExample_th,
            isJNBZC_th: isJNBZC_th,
            JNBZC_th: JNBZC_th,
            isJNTWC_th: isJNTWC_th,
            JNTWC_th: JNTWC_th,
            FentryId: FentryId,
            // FFinishQty: FFinishQty,
            FAuxPropId: FAuxPropId,

        })

    });
    //疵点列表
    $("#sub-table-body tr").each(function() {//table-body表单的分录行tr
        cdname = $(this).find("td:eq(0)").text();//疵点名称
        local = $(this).find("td:eq(1)").text();//位置local
        cdlenth = $(this).find("td:eq(2)").text();//米数
        score = $(this).find("td:eq(3)").text();//个数
        cdvalue = $(this).find("td:eq(4)").text();//疵点值
        count = $(this).find("td:eq(5)").text();//总
        barCode = $(this).find("td:eq(6)").text();//对应条码

        checkListCdArray.push({
            cdname: cdname,
            local: local,
            cdlenth: cdlenth,
            score: score,
            cdvalue: cdvalue,
            count: count,
            barCode: barCode,

        })

    });

    var checkNumber = $("#checkNumber").val();

    var checkList = {
        materialNumber: $("#materialNumber").val(),
        materialName: $("#materialName").val(),
        specification: $("#doorWidth").val(),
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
        fid: checkNumber,
        receiveFid: receiveFid,
        receiveFEntryId: receiveFEntryId,
        checkListArray: checkListArray,
        checkListCdArray:checkListCdArray,
        checkerNumber: $("#checker").val(),
        sourceBillNo: $("#salOrderBillNo").val(),
        gangNumber: $("#gangNumber").val(),//缸号
        jylx:$("#jytpye").val(),
        tflx:$("#dropType").val(),
        flNumber:$("#flNumber").val(),//花号
        flNote:$("#flNote").val(),//花型描述
        barCodevalue:$("#barCode").val(),//条码
        color:$("#color").val(),//辅助属性
        OperNumber:OperNumber,//工序计划号

        xsy:xsy,
        ywbm:ywbm,
        kh:kh,
        ck:ck,
        fdata:fdata,
        upstreamNumber:upstreamNumber,
        scddhNumber:scddhNumber,


    };
    if(checkNumber !== "" && flagmi && isSaveValidate) {
        // 锁定按钮
        $('#myButton').prop('disabled', true).addClass('disabled');
        $('#addRow').prop('disabled', true).addClass('disabled');
        $('#killRow').prop('disabled', true).addClass('disabled');
        $('#deleteRow').prop('disabled', true).addClass('disabled');
        console.log('上传数据包：'+JSON.stringify(checkList));
        $.ajax({
            type: "post",
            url: "check/saveList",
            data: JSON.stringify(checkList),
            contentType: "application/json",
            success: function (data) {
                if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                    var number=data["Result"]["ResponseStatus"]["SuccessEntitys"][0]["Number"];
                    $("#checkNumber").val(number);

                    if(checkNumber !== "") {
                        // console.log('上传数据包：'+JSON.stringify(checkList));
                        //barCode.value !== "" ||
                        $.ajax({
                            type: "post",
                            url: "check/checkList2",
                            data: number,
                            contentType: "application/json",
                            success: function (data) {
                                if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                                    /*这个方法里是ajax发送请求成功之后执行的代码*/
                                    alert("上传成功！");
                                    clearData();
                                    // 解锁按钮并删除样式类
                                    // $('#myButton').prop('disabled', false).removeClass('disabled');
                                    // 解锁按钮
                                    $('#killRow').prop('disabled', false);

                                    setTimeout(function () {
                                        $(".alert").hide(); // 2秒后隐藏弹窗
                                    }, 2000);
                                } else {
                                    var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                                    alert(errors);
                                }
                            },
                            error: function (msg) {
                                alert("ajax连接异常：" + msg);
                                // 解锁按钮并删除样式类
                                $('#myButton').prop('disabled', false).removeClass('disabled');
                                $('#addRow').prop('disabled', false).removeClass('disabled');
                                $('#killRow').prop('disabled', false).removeClass('disabled');
                                $('#deleteRow').prop('disabled', false).removeClass('disabled');
                            }
                        });
                    }
                } else {
                    var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                    $('#myButton').prop('disabled', false).removeClass('disabled');
                    $('#addRow').prop('disabled', false).removeClass('disabled');
                    $('#killRow').prop('disabled', false).removeClass('disabled');
                    $('#deleteRow').prop('disabled', false).removeClass('disabled');
                    alert(errors);
                }
            },
            error: function (msg) {
                alert("ajax连接异常：" + msg);
                $('#myButton').prop('disabled', false).removeClass('disabled');
                $('#addRow').prop('disabled', false).removeClass('disabled');
                $('#killRow').prop('disabled', false).removeClass('disabled');
                $('#deleteRow').prop('disabled', false).removeClass('disabled');
            }
        });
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
    // 解锁按钮并删除样式类
    $('#myButton').prop('disabled', false).removeClass('disabled');
    $("#myButton").prop("disabled", false);
    // 解锁按钮
    $('#killRow').prop('disabled', false).removeClass('disabled');
    $('#addRow').prop('disabled', false).removeClass('disabled');
    $('#deleteRow').prop('disabled', false).removeClass('disabled');
    //$("#killRow").prop("disabled", false);
    addRow.disabled = false; // 启用按钮
    const disable1 = $("#disable1");//jquery写法 id选择器
    disable1.find("input, textarea, select").prop("disabled", true); // 禁用 disable1 内的所有表单元素 如 input、textarea、select 等
    const disable2 = $("#disable2");
    disable2.find("input, textarea, select").prop("disabled", true);
    $("#barCode").val("");
    $("#isPass").val("合格");
    $("#checkNumber").val("");
    $("#checkBillNumber").val("");
    $("#materialNumber").val("");
    $("#materialName").val("");
    $("#doorWidth").val("");
    $("#flNumber").val("");
    $("#color").val("");
    $("#gangNumber").val("");
    $("#salOrderBillNo").val("");

    $("#difficulty").val("一级");

    $("#actualValue").val("");
    $("#doorWidthAll1").val("");
    $("#doorWidthAll2").val("");
    $("#doorWidthAll3").val("");
    $("#pcsNum").val("");
    $("#doorWidthAvailable1").val("");
    $("#doorWidthAvailable2").val("");
    $("#doorWidthAvailable3").val("");
    $("#textValue").val("");
    $("#isAndExample").prop("checked", false);
    $("#andExample").val("");
    $("#isJNBZC").prop("checked", false);
    $("#JNBZC").val("");
    $("#isJNTWC").prop("checked", false);
    $("#JNTWC").val("");
    $("#remark").val("");
    $("#flNote").val("");
    $("#total").text("");



    upstreamNumber = "";
    scddhNumber = "";
    orgNumber = "";
    unitNumber = "";
    tbody.innerHTML = "";
    // subTbody.innerHTML = "";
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
    $("#table-body").empty();
    $("#sub-table-body").empty();


}


//
// var ceshi=document.getElementById("ceshi")
// //测试按钮
// ceshi.addEventListener("click", function(event) {
//     var trigger=document.getElementById("trigger")
//     trigger.click();
// });



function createRows(seq, barCode) {//新增卷

    // const disable1 = document.getElementById("disable1");js的写法
    const disable1 = $("#disable1");//jquery写法 id选择器
    // disable1.setAttribute("disabled", "true"); // 锁定整个单个元素
    disable1.find("input, textarea, select").prop("disabled", false); // 禁用 disable1 内的所有表单元素 如 input、textarea、select 等
    const disable2 = $("#disable2");
    disable2.find("input, textarea, select").prop("disabled", false);
    resetTableColors();


    var x="";
    var isx="";
    var y="";
    var isy="";
    var z="";
    var isz="";

    var list=[];
    var seq2;
    $("#table-body tr").each(function() {//table-body表单的分录行tr
        x = $(this).find("td:eq(16)").text();//与参考样
        isx = $(this).find("td:eq(15)").text();//是否与参考样
        y = $(this).find("td:eq(18)").text();//与参考样
        isy = $(this).find("td:eq(17)").text();//是否卷内边中差
        z = $(this).find("td:eq(20)").text();//卷内边中差
        isz = $(this).find("td:eq(19)").text();//是否卷内头尾差

        var code=$(this).find("td:eq(2)").text();
        var lastIndex = code.lastIndexOf('-');

        var extractedValue = code.substring(++lastIndex, ++code.length);
        if (isNaN(extractedValue)) {
            extractedValue = 0;
        }
        list.push(parseInt(extractedValue));

    });
    var max=Math.max.apply(null, list);
    if (max === -Infinity) {
        max=parseInt(seq);
    }
    seq2=max+1;

    // if(seq<=max){
    //     seq2=max+1;
    // }
    // 创建新行
    var newRow = document.createElement("tr");
    newRow.className = "height30";

    newRow.addEventListener("mouseenter", function () {
        this.style.backgroundColor = 'lightblue'; // 鼠标悬停时的颜色
    });
    newRow.addEventListener("mouseleave", function () {
        this.style.backgroundColor = 'initial'; // 恢复默认颜色
        calculateSum();
    });

    // 创建新单元格并设置内容
    var cell1 = document.createElement("td");//米数
    // cell1.className = "editable";
    cell1.contentEditable = "false";
    cell1.textContent = "";
    cell1.id = "mishu"
    cell1.onkeydown = function(event) {
        checkEnter(event, barCode);
    }
    // 将焦点设置在新单元格中
    setTimeout(function() {
        cell1.focus();
    }, 0);
    cell1.oninput = function() {
        calculateSum();
    }
    newRow.appendChild(cell1);

    var cell2 = document.createElement("td");
    cell2.id = "juanhao"
    cell2.contentEditable = "true";
    cell2.setAttribute("onfocus", "setNumberInput(this)");
    cell2.textContent = (parseInt(seq) + 1).toString();
    cell2.addEventListener("input", function() {
        var clickedRows = document.querySelectorAll(".clicked");
        var barCode = document.getElementById("barCode").value;
        var jcode=clickedRows[1].textContent;//卷号
        clickedRows[2].textContent=barCode+"-"+jcode;
    });
    // cell2.addEventListener("input", function() {
    //     var clickedRows = document.querySelectorAll(".clicked");
    //
    //     var prevalue=clickedRows[2].textContent;
    //     var ziRows = document.querySelectorAll("#sub-table-body tr");
    //     for (var j = 0; j < ziRows.length; j++) {
    //
    //         var tabContentCell = ziRows[j].querySelector(".tab-content");//class选择器
    //         if (tabContentCell.innerText === prevalue) {
    //             ziRows[j].cells[6].textContent=barCode + "-" +clickedRows[1].textContent;
    //         }
    //     }
    //
    //
    //     clickedRows[2].textContent=barCode + "-" +clickedRows[1].textContent;
    //
    // });
    newRow.appendChild(cell2);

    var cell3 = document.createElement("td");
    cell3.id = "qrcode"

    cell3.textContent = barCode + "-" + seq2;
    newRow.appendChild(cell3);

    var cell4 = document.createElement("td");//面料问题
    cell4.id = "mianliaowarn"
    cell4.contentEditable = "false";
    cell4.textContent = "";
    cell4.onkeydown = function(event) {

        checkEnter(event, barCode);
    }
    newRow.appendChild(cell4);

    var cell5 = document.createElement("td");//实测值
    cell5.textContent = "";
    cell5.id = "actualValue_th";
    cell5.className = "tab-content";

    newRow.appendChild(cell5);


    var cell6 = document.createElement("td");
    cell6.textContent = "";
    cell6.id = "pcsNum_th";
    cell6.className = "tab-content";
    newRow.appendChild(cell6);

    var cell7 = document.createElement("td");
    cell7.textContent = "";
    cell7.id = "textValue_th";
    cell7.className = "tab-content";
    newRow.appendChild(cell7);

    var cell8 = document.createElement("td");
    cell8.textContent = "";
    cell8.id = "doorWidthAll1_th";
    cell8.className = "tab-content";
    newRow.appendChild(cell8);

    var cell9 = document.createElement("td");
    cell9.textContent = "";
    cell9.id = "doorWidthAll2_th";
    cell9.className = "tab-content";
    newRow.appendChild(cell9);

    var cell10 = document.createElement("td");
    cell10.textContent = "";
    cell10.id = "doorWidthAll3_th";
    cell10.className = "tab-content";
    newRow.appendChild(cell10);

    var cell11 = document.createElement("td");
    cell11.textContent = "";
    cell11.id = "doorWidthAvailable1_th";
    cell11.className = "tab-content";
    newRow.appendChild(cell11);

    var cell12 = document.createElement("td");
    cell12.textContent = "";
    cell12.id = "doorWidthAvailable2_th";
    cell12.className = "tab-content";
    newRow.appendChild(cell12);

    var cell13 = document.createElement("td");
    cell13.textContent = "";
    cell13.id = "doorWidthAvailable3_th";
    cell13.className = "tab-content";
    newRow.appendChild(cell13);

    var cell14 = document.createElement("td");
    cell14.textContent = "";
    cell14.id = "remark_th";
    // cell14.className = "tab-content";
    newRow.appendChild(cell14);

    var cell15 = document.createElement("td");
    cell15.textContent = "合格";
    cell15.id = "isPass_th";
    cell15.className = "tab-content";
    newRow.appendChild(cell15);



    var cell16 = document.createElement("td");//是否与参考样
    cell16.textContent = isx;
    cell16.id = "isAndExample_th";
    cell16.className = "tab-content";
    newRow.appendChild(cell16);

    var cell17 = document.createElement("td");
    cell17.textContent = x;
    cell17.id = "andExample_th";
    cell17.className = "tab-content";
    newRow.appendChild(cell17);

    var cell18 = document.createElement("td");//卷内边中差
    cell18.textContent = isy;
    cell18.id = "isJNBZC_th";
    cell18.className = "tab-content";
    newRow.appendChild(cell18);

    var cell19 = document.createElement("td");
    cell19.textContent = y;
    cell19.id = "JNBZC_th";
    cell19.className = "tab-content";
    newRow.appendChild(cell19);

    var cell20 = document.createElement("td");//卷内头尾差
    cell20.textContent = isz;
    cell20.id = "isJNTWC_th";
    cell20.className = "tab-content";
    newRow.appendChild(cell20);

    // var cell20 = document.createElement("td");
    // cell20.type = "checkbox";
    // cell20.checked = true;
    // cell20.id = "isJNTWC_th";
    // cell20.className = "tab-content";
    // newRow.appendChild(cell20);

    var cell21 = document.createElement("td");
    cell21.textContent = z;
    cell21.id = "JNTWC_th";
    cell21.className = "tab-content";
    newRow.appendChild(cell21);




    cell1.addEventListener("focus", function () {
        setNumberInput(this);//设置数子键盘
    });
    cell4.addEventListener("focus", function () {
        setNumberInput(this);
    });
    //点击米数，卷号，条码，面料都触发
    cell1.addEventListener("click", cellsClick);
    cell2.addEventListener("click", cellsClick);
    cell3.addEventListener("click", cellsClick);
    cell4.addEventListener("click", cellsClick);
    cell14.addEventListener("click", cellsClick);

//    cell5.addEventListener("input", function() {
//            alert("SHU");
//            cell1.textContent = cell5.textContent;
//        });

    cellsClick();
//    newRow.classList.add('clicked');
//    addClickedClass(cell1, cell2, cell3, cell4, cell5, cell6, cell7, cell8, cell9, cell10, cell11, cell12, cell13, cell14, cell15, cell16, cell17, cell18, cell19, cell20, cell21);
//    getValueTh(cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13,cell14,cell15,cell16,cell17,cell18,cell19,cell20,cell21);//给界面绑定值
//    qrcodeNuber=cell3.textContent;//获取选中行的二维码号
//    $("#sub-table-body tr").each(function() {
//        if($(this).find("td:eq(5)").text() === qrcodeNuber){
//            $(this).show();
//        }else
//        {
//            $(this).hide();;
//        }
//    });

    function cellsClick(){
        const disable1 = $("#disable1");//jquery写法 id选择器
        disable1.find("input, textarea, select").prop("disabled", false); // 禁用 disable1 内的所有表单元素 如 input、textarea、select 等
        const disable2 = $("#disable2");
        disable2.find("input, textarea, select").prop("disabled", false);

        resetTableColors();// 取消其他行的深蓝色
        //标记点击行的数据添加深蓝色
        addClickedClass(cell1,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13,cell14,cell15,cell16,cell17,cell18,cell19,cell20,cell21);
        getValueTh(cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13,cell14,cell15,cell16,cell17,cell18,cell19,cell20,cell21);//给界面绑定值
        qrcodeNuber=cell3.textContent;//获取选中行的二维码号

        $("#sub-table-body tr").each(function() {
            if($(this).find("td:eq(6)").text() === qrcodeNuber){
                $(this).show();
            }else
            {
                $(this).hide();
            }
        });

    }

    function resetTableColors() {
        var body = document.getElementById("mainTable");
        var rows = body.getElementsByTagName('tr');
        for (var j = 0; j < rows.length; j++) {
            var cells = rows[j].getElementsByTagName('td');
            for (var i = 0; i < cells.length; i++) {
                cells[i].classList.remove('clicked'); // 取消其他行的深蓝色
            }
        }
    }

    function addClickedClass() {//arguments就是形参，是刚刚addClickedClass标记的值
        for (var i = 0; i < arguments.length; i++) {
            arguments[i].classList.add('clicked'); // 单击时添加深蓝色
        }
    }

    function getValueTh() {//arguments就是形参 这里arguments[0]指cell5实测值
        $("#actualValue").val(arguments[0].textContent);
        $("#pcsNum").val(arguments[1].textContent);
        $("#textValue").val(arguments[2].textContent);
        $("#doorWidthAll1").val(arguments[3].textContent);
        $("#doorWidthAll2").val(arguments[4].textContent);
        $("#doorWidthAll3").val(arguments[5].textContent);
        $("#doorWidthAvailable1").val(arguments[6].textContent);
        $("#doorWidthAvailable2").val(arguments[7].textContent);
        $("#doorWidthAvailable3").val(arguments[8].textContent);
        $("#remark").val(arguments[9].textContent);
        $("#isPass").val(arguments[10].textContent);
        var isAndExample = document.getElementById('isAndExample');
        isAndExample.checked = arguments[11].textContent;
        $("#andExample").val(arguments[12].textContent);
        var isJNBZC = document.getElementById('isJNBZC');
        isJNBZC.checked = arguments[13].textContent;
        $("#JNBZC").val(arguments[14].textContent);
        var isJNTWC = document.getElementById('isJNTWC');
        isJNTWC.checked = arguments[15].textContent;
        $("#JNTWC").val(arguments[16].textContent);
    }

    // 将新行添加到tbody中
    tbody.appendChild(newRow);
    newRow.scrollIntoView();
    // makeEditable('editable-table', {
    //     editableColumns: [1, 4] // 米数和问题列可编辑
    // });
    calculateSum();
}
//初始化字段默认锁定
$(function() {
    // const disable1 = document.getElementById("disable1");js的写法
    const disable1 = $("#disable1");//jquery写法 id选择器
    // disable1.setAttribute("disabled", "true"); // 锁定整个单个元素
    disable1.find("input, textarea, select").prop("disabled", true); // 禁用 disable1 内的所有表单元素 如 input、textarea、select 等
    const disable2 = $("#disable2");
    disable2.find("input, textarea, select").prop("disabled", true);
});

var killisClick = true;

//结束卷
killRow.addEventListener("click", function() {

    calculateSum();
    if(killisClick) {
        //定时器
        killisClick = false;
        setTimeout(function() {
            killisClick = true;

        }, 3000);//5秒内不能重复点击
    }else{
        alert("请不要短时间内重复点击按钮")
        return;
    }
    var clickedRows = document.querySelectorAll(".clicked");


    if (clickedRows.length === 0){
        alert("未选卷明细行，请先选中再提交卷!");
        return;
    }
    if (clickedRows[1].textContent=="" && clickedRows[14].textContent!=="返修"){
        alert("此行卷号为空,但不是返修，请删除此行,并重新生成!");
        return;
    }

    var jh = clickedRows[1].textContent;//选中卷号


    var barCode = document.getElementById("barCode");
    var checkListArray = [];
    var checkListCdArray = [];
    // 遍历每一行
    var flagmi=true;
    $("#table-body tr").each(function() {//table-body表单的分录行tr
        var meter = $(this).find("td:eq(0)").text();//每一行的第一个td
        var seq = $(this).find("td:eq(1)").text();

        if (meter === jh) {
            $(this)[0].scrollIntoView();
        }
        var barCode = $(this).find("td:eq(2)").text();
        var note = $(this).find("td:eq(3)").text();
        actualValue_th= $(this).find("td:eq(4)").text();//实测值
        if (actualValue_th===""){
            alert("米数不能为空");
            document.getElementById("addRow").disabled = false; // 启用按钮

            flagmi=false;
            addRow.disabled = false; // 启用按钮
            return;
        }
        pcsNum_th= $(this).find("td:eq(5)").text();//份数
        textValue_th= $(this).find("td:eq(6)").text();//纬弓/纬斜高度
        doorWidthAll1_th= $(this).find("td:eq(7)").text();//全门幅1
        doorWidthAll2_th= $(this).find("td:eq(8)").text();//全门幅2
        doorWidthAll3_th= $(this).find("td:eq(9)").text();//全门幅3
        doorWidthAvailable1_th= $(this).find("td:eq(10)").text();//有效门幅1
        doorWidthAvailable2_th= $(this).find("td:eq(11)").text();//有效门幅2
        doorWidthAvailable3_th= $(this).find("td:eq(12)").text();//有效门幅3
        remark_th= $(this).find("td:eq(13)").text();//备注
        isPass_th= $(this).find("td:eq(14)").text();//卷合格判定
        isAndExample_th= $(this).find("td:eq(15)").text();//是否与参考样
        andExample_th= $(this).find("td:eq(16)").text();//与参考样
        isJNBZC_th= $(this).find("td:eq(17)").text();//是否卷内边中差
        JNBZC_th= $(this).find("td:eq(18)").text();//卷内边中差
        isJNTWC_th= $(this).find("td:eq(19)").text();//是否卷内头尾差
        JNTWC_th= $(this).find("td:eq(20)").text();//卷内头尾差
        if($('#dropType').val() === "委外") {
            FentryId=receiveFEntryId;//工序的分录id
        }else{
            FentryId= $(this).find("td:eq(21)").text();//工序的分录id
        }
        // FentryId= $(this).find("td:eq(21)").text();//工序的分录id
        //FentryId=receiveFEntryId;//工序的分录id
        // FFinishQty= $(this).find("td:eq(22)").text();//完工数量
        // FAuxPropId= $(this).find("td:eq(23)").text();//辅助属性
        FAuxPropId=$("#color").val()

        checkListArray.push({
            meter: meter,
            seq: seq,
            barCode: barCode,
            note: note,

            actualValue_th: actualValue_th,
            pcsNum_th: pcsNum_th,
            actualValue_th: actualValue_th,
            textValue_th: textValue_th,
            doorWidthAll1_th: doorWidthAll1_th,
            doorWidthAll2_th: doorWidthAll2_th,
            doorWidthAll3_th: doorWidthAll3_th,
            doorWidthAvailable1_th: doorWidthAvailable1_th,
            doorWidthAvailable2_th: doorWidthAvailable2_th,
            doorWidthAvailable3_th: doorWidthAvailable3_th,
            remark_th: remark_th,
            isPass_th: isPass_th,
            isAndExample_th: isAndExample_th,
            andExample_th: andExample_th,
            isJNBZC_th: isJNBZC_th,
            JNBZC_th: JNBZC_th,
            isJNTWC_th: isJNTWC_th,
            JNTWC_th: JNTWC_th,
            FentryId: FentryId,
            // FFinishQty: FFinishQty,
            FAuxPropId: FAuxPropId,

        })

    });

    //疵点列表
    $("#sub-table-body tr").each(function() {//table-body表单的分录行tr
        cdname = $(this).find("td:eq(0)").text();//疵点名称
        local = $(this).find("td:eq(1)").text();//位置local
        cdlenth = $(this).find("td:eq(2)").text();//米数
        score = $(this).find("td:eq(3)").text();//个数
        cdvalue = $(this).find("td:eq(4)").text();//疵点值
        count = $(this).find("td:eq(5)").text();//总
        barCode = $(this).find("td:eq(6)").text();//对应条码

        checkListCdArray.push({
            cdname: cdname,
            local: local,
            cdlenth: cdlenth,
            score: score,
            cdvalue: cdvalue,
            count: count,
            barCode: barCode,

        })

    });

    var checkNumber = $("#checkNumber").val();

    var checkList = {
        materialNumber: $("#materialNumber").val(),
        materialName: $("#materialName").val(),
        specification: $("#doorWidth").val(),
        upstreamNumber: upstreamNumber,
        scddhNumber: scddhNumber,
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
        fid: checkNumber,
        receiveFid: receiveFid,
        receiveFEntryId: receiveFEntryId,
        checkListArray: checkListArray,
        checkListCdArray:checkListCdArray,
        checkerNumber: $("#checker").val(),
        // checkerNumber: $('#checker option:selected').text(),
        sourceBillNo: $("#salOrderBillNo").val(),
        gangNumber: $("#gangNumber").val(),//缸号
        jylx:$("#jytpye").val(),
        tflx:$("#dropType").val(),
        flNumber:$("#flNumber").val(),//花号
        flNote:$("#flNote").val(),//花型描述
        barCodevalue:$("#barCode").val(),//条码
        color:$("#color").val(),//辅助属性
        OperNumber:OperNumber,//工序计划号

        xsy:xsy,
        ywbm:ywbm,
        kh:kh,
        ck:ck,
        clickjh:jh,
        fdata:fdata

    };
    if(checkNumber !== "" && flagmi) {
        console.log('上传数据包：'+JSON.stringify(checkList));
        //barCode.value !== "" ||
        $.ajax({
            type: "post",
            url: "check/saveList",
            data: JSON.stringify(checkList),
            contentType: "application/json",
            success: function (data) {
                if (data["Result"]["ResponseStatus"]["IsSuccess"] === true) {
                     var number=data["Result"]["ResponseStatus"]["SuccessEntitys"][0]["Number"];
                     $("#checkNumber").val(number);
                     printTemplate();
                    addRow.disabled = false; // 启用按钮
                } else {
                    var errors = data["Result"]["ResponseStatus"]["Errors"][0]["Message"]
                    alert(errors);
                }
                // 解锁按钮
                $('#killRow').prop('disabled', false);
                var clickedElements = document.querySelectorAll('.clicked');

                if($('#dropType').val() === "自制") {
                    // 为每个元素设置绿色背景色
                    clickedElements.forEach(function (element) {
                        element.style.backgroundColor = 'rgba(38,255,0,0.53)';
                    });
                }
            },
            error: function (msg) {
                alert("ajax连接异常：" + msg);
                // 解锁按钮
                $('#killRow').prop('disabled', false);
            }
        });
    }

    let addRow = document.getElementById("addRow"); // 使用原生 JavaScript 获取元素

    // 锁定按钮
    $('#killRow').prop('disabled', true);


    var selectedRow = document.querySelector(".clicked");

    subTable.classList.add("tab-content");
    tab1.click();
    mainTable.classList.remove("tab-content");
});
//新增卷
addRow.addEventListener("click", function() {


    // console.log("设置前的flog1:"+flog1+"flog2:"+flog2+"flog3:"+flog3);
    addRow.disabled = true;  // 禁用按钮
    tab1.click();
    //接触锁定
    var seq = 0;
    var barCode = document.getElementById("barCode").value;
    if(code !== "")
    {
        barCode = code;
    }
    var dataBody = document.getElementById("table-body");

    if(dataBody.rows.length > 0) {


        var tflx=document.getElementById('dropType').value
        var lastRow = dataBody.rows[dataBody.rows.length - 1];
        // flog1=lastRow.cells[16].textContent;
        // flog2=lastRow.cells[18].textContent;
        // flog3=lastRow.cells[20].textContent;
        // console.log("flog1:"+flog1+"flog2:"+flog2+"flog3:"+flog3);

        if(tflx==='自制'){

            seq = lastRow.cells[1].textContent;
            createRows(seq, barCode);
        }else{
            var rows = dataBody.rows;
            var seqValues = [];
            for (var i = 0; i < rows.length; i++) {
                var cells = rows[i].cells;//使用 cells 属性获取当前行的所有单元格
                if (cells.length > 1) { // 判断单元格数量是否足够
                    var seq = cells[1].textContent.trim(); // 取出第2列（从0开始）的单元格的文本内容
                    if (seq) { // 如果单元格的值不为空，则将其添加到数组中
                        // seqValues.push(parseInt(seq));
                        seqValues.push(parseInt(seq));
                    }
                }
            }
            // var maxSeq=0;
            // if (seqValues.length === 0) {
            //     seq = 0;
            // }else{
            //      maxSeq =findMissingNumber(seqValues)-1;
            // }

            var maxSeq = Math.max(...seqValues);
            if (maxSeq === -Infinity) {
                maxSeq = 0;
            }

            createRows(maxSeq, barCode);
    //输出不连续号
            function findMissingNumber(arr) {
                arr.sort(function(a, b) {
                    return a - b;
                });

                if (arr[0] !== 1) {
                    return 1;
                }

                for (var i = 0; i < arr.length - 1; i++) {
                    if (arr[i + 1] - arr[i] > 1) {
                        return arr[i] + 1;
                    }
                }

                return arr[arr.length - 1] + 1;
            }

        }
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
                        seq = data[0][0];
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
//删除选中行
deleteRow.addEventListener("click", function() {

    var dataBody = document.getElementById("table-body");
    // var rowCount = dataBody.rows.length;
    // dataBody.deleteRow(rowCount - 1);
    var tableRows = document.querySelectorAll("#table-body tr");
    var clickedRows = document.querySelectorAll(".clicked");
    for (var i = 0; i < tableRows.length; i++) {
        var qrcode = tableRows[i].querySelector("#qrcode").textContent;//对应的条形码
        if (qrcode === clickedRows[2].textContent) { // 比较引用是否相等
            dataBody.deleteRow(i);


            //并删除疵点对应分录
            var ziRows = document.querySelectorAll("#sub-table-body tr");
            for (var j = 0; j < ziRows.length; j++) {

                var tabContentCell = ziRows[j].querySelector(".tab-content");
                if (tabContentCell.innerText === qrcode) {
                    ziRows[j].parentNode.removeChild(ziRows[j]);
                }
            }
            // 获取目标行之前的一行
            if (i > 0) {
                var previousRow = tableRows[i - 1];
                let querySelectorAllElement = previousRow.querySelectorAll("td")[1];

                // 触发前一行的点击事件
                querySelectorAllElement.click();
            }
            break;
        }
    }
    console.log("length："+document.querySelectorAll("#table-body tr").length);
    if(document.querySelectorAll("#table-body tr").length===0){
        clearData();
    }


    //重启锁定
    var $tableBody = $("#table-body");
    // if ($tableBody.children().length === 0) {
    // if (tableRows.length === 0) {
        const disable1 = $("#disable1");//jquery写法 id选择器
        disable1.find("input, textarea, select").prop("disabled", true); // 禁用 disable1 内的所有表单元素 如 input、textarea、select 等
        const disable2 = $("#disable2");
        disable2.find("input, textarea, select").prop("disabled", true);
        let addRow = document.getElementById("addRow"); // 使用原生 JavaScript 获取元素
        addRow.disabled = false; // 启用按钮
    // }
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

// var flag123=true;
// function saveCheckList2() {
//     if(flag123===true) {
//         $("#myButton").prop("disabled", true);
//         flag123=false;
//         console.log("flag123" + flag123)
//     }
//     else{
//         $("#myButton").prop("disabled", false);
//         flag123=true;
//         console.log("flag123" + flag123)
//     }
// }

// 打开金蝶检验单弹出框
function openHistoryPopup() {


    if (popup !== null && !popup.closed) {
        popup.close();
        popup = null; // 将窗口引用置为空
    }

    popupCounter++;
    var left = (window.innerWidth - 900) / 2; // 800是新窗口的宽度
    var top = (window.innerHeight - 600) / 2; // 600是新窗口的高度
    popup = window.open('URL', '金蝶检验单' + popupCounter, 'width=900, height=600, left=' + left + ', top=' + top);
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
        "    <title>成品检验</title>\n" +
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

    // 创建一个label元素
    var wlLabel = popupDocument.createElement("label");
    wlLabel.textContent = "物料名称："; // 设置标签文本
    var wlPicker = popupDocument.createElement("input");
    wlPicker.type = "text2";
    wlPicker.id = "wlFilter"; // 设置id以便后续操作
    wlPicker.className = "datepicker";
// 监听输入框的输入事件
    wlPicker.addEventListener('input', function() {
        var searchText = wlPicker.value.trim(); // 获取输入框中的搜索文本，去除首尾空格
        // 遍历表格中的每一行，根据输入的文本进行过滤
        var rows = tableBody.getElementsByTagName('tr');
        for (var i = 0; i < rows.length; i++) {
            var inspectionTextCell = rows[i].getElementsByTagName('td')[3]; // 假设检验日期所在的列是第5列（索引从0开始）
            var inspectionText = inspectionTextCell.textContent;

            // 如果检验日期包含搜索文本，则显示该行，否则隐藏该行
            if (inspectionText.includes(searchText) || searchText === "") {
                rows[i].style.display = '';
            } else {
                rows[i].style.display = 'none';
            }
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
            var inspectionDateCell = rows[i].getElementsByTagName('td')[4]; // 假设检验日期所在的列是第8列（索引从0开始）
            var inspectionDate = inspectionDateCell.textContent;

            // 如果选择的日期与检验日期不匹配，则隐藏该行
            if (selectedDate !== inspectionDate && selectedDate !== "") {
                rows[i].style.display = 'none';
            } else {
                rows[i].style.display = ''; // 显示匹配的行
            }
        }
    });

// 创建一个label元素
    var jyyLabel = popupDocument.createElement("label");
    jyyLabel.textContent = "检验员："; // 设置标签文本
    var jyyPicker = popupDocument.createElement("input");
    jyyPicker.type = "text2";
    jyyPicker.id = "jyyFilter"; // 设置id以便后续操作
    jyyPicker.className = "datepicker";
// 监听输入框的输入事件
    jyyPicker.addEventListener('input', function() {
        var searchText = jyyPicker.value.trim(); // 获取输入框中的搜索文本，去除首尾空格
        // 遍历表格中的每一行，根据输入的文本进行过滤
        var rows = tableBody.getElementsByTagName('tr');
        for (var i = 0; i < rows.length; i++) {
            var inspectionTextCell = rows[i].getElementsByTagName('td')[7]; // 假设检验日期所在的列是第5列（索引从0开始）
            var inspectionText = inspectionTextCell.textContent;

            // 如果检验日期包含搜索文本，则显示该行，否则隐藏该行
            if (inspectionText.includes(searchText) || searchText === "") {
                rows[i].style.display = '';
            } else {
                rows[i].style.display = 'none';
            }
        }
    });

// 创建一个label元素
    var textLabel = popupDocument.createElement("label");
    textLabel.textContent = "计划跟踪号："; // 设置标签文本

    var textPicker = popupDocument.createElement("input");
    textPicker.type = "text2";
    textPicker.id = "textFilter"; // 设置id以便后续操作
    textPicker.className = "datepicker";

// 监听输入框的输入事件
    textPicker.addEventListener('input', function() {
        var searchText = textPicker.value.trim(); // 获取输入框中的搜索文本，去除首尾空格
        // 遍历表格中的每一行，根据输入的文本进行过滤
        var rows = tableBody.getElementsByTagName('tr');
        for (var i = 0; i < rows.length; i++) {
            var inspectionTextCell = rows[i].getElementsByTagName('td')[9]; // 假设检验日期所在的列是第5列（索引从0开始）
            var inspectionText = inspectionTextCell.textContent;

            // 如果检验日期包含搜索文本，则显示该行，否则隐藏该行
            if (inspectionText.includes(searchText) || searchText === "") {
                rows[i].style.display = '';
            } else {
                rows[i].style.display = 'none';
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
    var tr = popupDocument.createElement("tr");//行
    var th1 = popupDocument.createElement("th");//列
    th1.textContent = "检验单号";
    var th2 = popupDocument.createElement("th");
    th2.textContent = "单据状态";
    var th3 = popupDocument.createElement("th");
    th3.textContent = "物料编码";
    var th4 = popupDocument.createElement("th");
    th4.textContent = "物料名称";
    var th5 = popupDocument.createElement("th");
    th5.textContent = "日期";
    var th6 = popupDocument.createElement("th");
    th6.textContent = "检验员";
    var th7 = popupDocument.createElement("th");
    th7.textContent = "包号";
    var th8 = popupDocument.createElement("th");
    th8.textContent = "计划跟踪号";
    var th9 = popupDocument.createElement("th");
    th9.textContent = "总份数";
    var th10 = popupDocument.createElement("th");
    th10.textContent = "合格数";
    var th11 = popupDocument.createElement("th");
    th11.textContent = "不合格数";

    var th12 = popupDocument.createElement("th");
    th12.textContent = "花型描述";
    var th13 = popupDocument.createElement("th");
    th13.textContent = "颜色";

    var tableBody = popupDocument.createElement("tbody");
    tableBody.id="tableBody";

    $.ajax({
        type: "get",
        url: "check/selectBPCheckList2",
        data: {
            param: "F_CPJY"
        },
        success: function (data) {
            var uniqueDates = [];
            console.log("返回检验单:"+data)
            if (data.length > 0) {
                /*这个方法里是ajax发送请求成功之后执行的代码eveData为每一条*/
                data.forEach(function (eveData) {

                    if (!uniqueDates.includes(eveData[0])) {
                        uniqueDates.push(eveData[0]);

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
                    cell.addEventListener("dblclick", function () {//双击
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };


                            fillCurrentTable(eveData);

                            popup.close();

                        calculateSum();

                            // var tableRows = document.querySelectorAll("#table-body tr");
                            // console.log("tableRows:"+tableRows.length)
                            // if(tableRows.length>0){
                            //     tableRows[0].click();
                            // }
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
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                        // else
                        // {
                            fillCurrentTable(eveData);
                        calculateSum();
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
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                        // else
                        // {
                            fillCurrentTable(eveData);
                             calculateSum();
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
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                            fillCurrentTable(eveData);
                            calculateSum();
                            popup.close();

                        // }
                    });

                    var cell5 = popupDocument.createElement("td");
                    cell5.textContent = eveData[39].split('T')[0];
                    cell5.style.cursor = "pointer";
                    cell5.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                            fillCurrentTable(eveData);
                            calculateSum();
                            popup.close();

                        // }
                    });





                    var cell12 = popupDocument.createElement("td");//销售订单
                        cell12.textContent = eveData[18];
                        cell12.style.cursor = "pointer";
                        cell12.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                        // else
                        // {
                        fillCurrentTable(eveData);
                        calculateSum();
                        popup.close();

                        // }
                    });

                    var cell13 = popupDocument.createElement("td");//颜色
                        cell13.textContent = eveData[44];
                        cell13.style.cursor = "pointer";
                        cell13.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                        // else
                        // {
                        fillCurrentTable(eveData);
                        calculateSum();
                        popup.close();

                        // }
                    });

                    var cell6 = popupDocument.createElement("td");//成品检验员
                    cell6.textContent = eveData[42];
                    cell6.style.cursor = "pointer";
                    cell6.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                        // else
                        // {
                        fillCurrentTable(eveData);
                        calculateSum();
                        popup.close();

                        // }
                    });

                    var cell7 = popupDocument.createElement("td");//包号
                    cell7.textContent = eveData[4];
                    cell7.style.cursor = "pointer";
                    cell7.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                        // else
                        // {
                        fillCurrentTable(eveData);
                        calculateSum();
                        popup.close();

                        // }
                    });

                    var cell8 = popupDocument.createElement("td");//销售订单
                    cell8.textContent = eveData[43];
                    cell8.style.cursor = "pointer";
                    cell8.addEventListener("dblclick", function () {
                        var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                        if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                            popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                            $("#myButton").prop("disabled", true);
                            $("#killRow").prop("disabled", true);
                            $('#addRow').prop("disabled", true);
                            $('#deleteRow').prop("disabled", true);
                        }else{
                            $("#myButton").prop("disabled", false);
                            $("#killRow").prop("disabled", false);
                            $('#addRow').prop("disabled", false);
                            $('#deleteRow').prop("disabled", false);
                        };
                        // else
                        // {
                        fillCurrentTable(eveData);
                        calculateSum();
                        popup.close();

                        // }
                    });

                        var cell9 = popupDocument.createElement("td");//销售订单
                        cell9.textContent = eveData[47];
                        cell9.style.cursor = "pointer";
                        cell9.addEventListener("dblclick", function () {
                            var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                            if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                                popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                                $("#myButton").prop("disabled", true);
                                $("#killRow").prop("disabled", true);
                                $('#addRow').prop("disabled", true);
                                $('#deleteRow').prop("disabled", true);
                            }else{
                                $("#myButton").prop("disabled", false);
                                $("#killRow").prop("disabled", false);
                                $('#addRow').prop("disabled", false);
                                $('#deleteRow').prop("disabled", false);
                            };
                            // else
                            // {
                            fillCurrentTable(eveData);
                            calculateSum();
                            popup.close();

                            // }
                        });

                        var cell10 = popupDocument.createElement("td");//销售订单
                        cell10.textContent = eveData[48];
                        cell10.style.cursor = "pointer";
                        cell10.addEventListener("dblclick", function () {
                            var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                            if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                                popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                                $("#myButton").prop("disabled", true);
                                $("#killRow").prop("disabled", true);
                                $('#addRow').prop("disabled", true);
                                $('#deleteRow').prop("disabled", true);
                            }else{
                                $("#myButton").prop("disabled", false);
                                $("#killRow").prop("disabled", false);
                                $('#addRow').prop("disabled", false);
                                $('#deleteRow').prop("disabled", false);
                            };
                            // else
                            // {
                            fillCurrentTable(eveData);
                            calculateSum();
                            popup.close();

                            // }
                        });

                        var cell11 = popupDocument.createElement("td");//销售订单
                        cell11.textContent = eveData[49];
                        cell11.style.cursor = "pointer";
                        cell11.addEventListener("dblclick", function () {
                            var deepBlueRows = popupDocument.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
                            if(deepBlueRows[1].textContent === "审核中" || deepBlueRows[1].textContent === "已审核") {
                                popup.alert(deepBlueRows[1].textContent + "的单据不允许修改！");
                                $("#myButton").prop("disabled", true);
                                $("#killRow").prop("disabled", true);
                                $('#addRow').prop("disabled", true);
                                $('#deleteRow').prop("disabled", true);
                            }else{
                                $("#myButton").prop("disabled", false);
                                $("#killRow").prop("disabled", false);
                                $('#addRow').prop("disabled", false);
                                $('#deleteRow').prop("disabled", false);
                            };
                            // else
                            // {
                            fillCurrentTable(eveData);
                            calculateSum();
                            popup.close();

                            // }
                        });

                    cell.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell2.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell3.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell4.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell5.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell6.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell7.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell8.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell9.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell10.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
                    });
                    cell11.addEventListener("click", function () {
                        resetTableColors();
                        addClickedClass(cell,cell2,cell3,cell4,cell5,cell6,cell7,cell8,cell9,cell10,cell11,cell12,cell13);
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
                    historyEntry.appendChild(cell12);
                    historyEntry.appendChild(cell13);
                    historyEntry.appendChild(cell6);
                    historyEntry.appendChild(cell7);
                    historyEntry.appendChild(cell8);
                    historyEntry.appendChild(cell9);
                    historyEntry.appendChild(cell10);
                    historyEntry.appendChild(cell11);
                    tableBody.appendChild(historyEntry);
                }
                });
                calculateSum();
            } else {
                popup.alert("成品检验单不存在！");
            }
        },
        error: function (msg) {
            popup.alert("ajax连接异常：" + msg);
        }
    });

    buttonDiv.appendChild(buttonSubmit);
    buttonDiv.appendChild(buttonAudit);
    buttonDiv.appendChild(buttonUnAudit);
    buttonDiv.appendChild(buttonDelete);
    buttonDiv.appendChild(document.createElement('br'));

    buttonDiv.appendChild(wlLabel);
    buttonDiv.appendChild(wlPicker);
    buttonDiv.appendChild(document.createTextNode('\u00A0'));buttonDiv.appendChild(document.createTextNode('\u00A0'));
    buttonDiv.appendChild(datePicker);//日期过滤

    buttonDiv.appendChild(jyyLabel);
    buttonDiv.appendChild(jyyPicker);

    buttonDiv.appendChild(textLabel);//计划跟踪标签
    buttonDiv.appendChild(textPicker);//计划跟踪过滤
    popupDocument.body.appendChild(buttonDiv);
    tr.appendChild(th1);
    tr.appendChild(th2);
    tr.appendChild(th3);
    tr.appendChild(th4);
    tr.appendChild(th5);
    tr.appendChild(th12);
    tr.appendChild(th13);
    tr.appendChild(th6);
    tr.appendChild(th7);
    tr.appendChild(th8);
    tr.appendChild(th9);
    tr.appendChild(th10);
    tr.appendChild(th11);

    thead.appendChild(tr);
    table.appendChild(thead);
    table.appendChild(tableBody);
    tableDiv.appendChild(table);
    pageDiv.appendChild(tableDiv);
    sectionDiv.appendChild(pageDiv);
    popupDocument.body.appendChild(sectionDiv);

    calculateSum();
}

// var ceshi=document.getElementById("ceshi")
// //测试按钮
// ceshi.addEventListener("click", function(event) {
//     $("#checker").val("董亮");//表头的检验员赋值
// });
// 填充当前表格内容
function fillCurrentTable(details) {
    valitatorFlag=false;
    // 解锁按钮
    // $('#killRow').prop('disabled', false);
    // addRow.disabled = false; // 启用按钮
    tbody.innerHTML = ""; // 清空表格内容
    subTbody.innerHTML = ""; // 清空表格内容
    // var checkNumber = document.getElementById("checkNumber");
    // checkNumber.textContent = details[0];
    // checkNumber.value = details[10];


    if (details[41]==='染色'){
        $("#jytpye").val('染色');
    }else{
        $("#jytpye").val('数码印花');
    }

    if (details[40]==='JYD004_SYS'){
        $("#dropType").val('自制');
    }else{
        $("#dropType").val('委外');
    }

    $("#checkNumber").val(details[0]);
    $("#checkBillNumber").val(details[0]);
    $("#materialNumber").val(details[2]);
    $("#materialName").val(details[3]);
    $("#flNumber").val(details[17]);//花号
    $("#flNote").val(details[18]);//花型描述
    $("#gangNumber").val(details[19]);//缸号
    $("#salOrderBillNo").val(details[20]);//销售订单号
    $("#actualValue").val(details[21]);//实测值
    $("#doorWidthAll1").val(details[22]);//全门幅1
    $("#doorWidthAll2").val(details[23]);//全门幅2
    $("#doorWidthAll3").val(details[24]);//全门幅3

    $("#isPass").val(details[26]);//卷合格判定
    $("#pcsNum").val(details[27]);//份数
    $("#doorWidthAvailable1").val(details[28]);//有效门幅
    $("#doorWidthAvailable2").val(details[29]);//
    $("#doorWidthAvailable3").val(details[30]);//
    $("#textValue").val(details[31]);//纬弓/纬斜高度

    if(details[32]==="符合"){//与参考样
        $("#isAndExample").prop("checked", true);
    }else{
        $("#isAndExample").prop("checked", false);
    }
    $("#andExample").val(details[33]);//与参考样值

    if(details[34]==="符合"){//卷内边中差
        $("#isJNBZC").prop("checked", true);
    }else {
        $("#isJNBZC").prop("checked", false);
    }
    $("#JNBZC").val(details[35]);//卷内边中差值

    if(details[36]==="符合"){//卷内头尾差
        $("#isJNTWC").prop("checked", true);
    }else{
        $("#isJNTWC").prop("checked", false);
    }
    $("#JNTWC").val(details[37]);//卷内头尾差值
    $("#remark").val(details[38]);//备注
    fdata= details[39];//日期
    $("#color").val(details[44]);//辅助属性
    $("#barCode").val(details[45]);//条码

    $("#checker").val(details[46]);//表头的检验员赋值

    xsy=details[50];
    ywbm=details[51];
    kh=details[52];
    ck=details[53];
    upstreamNumber=details[54];
    scddhNumber=details[55];

    // $("#actualValue").val(details[22]);//实测值
    // $("#bagNumber").val(details[4]);
    // $("#bagProblem").val(details[5]);
    $("#doorWidth").val(details[7]);
    // $("#supplier").val(details[8]);
    // $("#sourceBillNo").val(details[9]);
    // $("#checker").val("");
    // $("#checkDate").val(details[6].substring(0, details[6].indexOf("T")));
    orgNumber = details[11];//组织
    unitNumber = details[13];//单位
    if(details[12] === "2") {//业务类型
        billTypeNumber = "SLD03_SYS";
    }
    else{
        billTypeNumber = "SLD01_SYS";
    }
    supplierNumber = details[14];//供应商
    receiveFid = details[15];//源单内码FEntity_Link_FSBillId
    receiveFEntryId = details[16];// 源单分录内码：FEntity_Link_FSId
    // auxPropId = details[6];
    // lotNumber = details[6];
    // extAuxUnitNumber = details[6];
    // qty6 = details[6];
    // baseUnitNumber = details[6];
    actReceiveQty = "0";
    //疵点分录赋值
    $.ajax({
        type: "get",
        url: "check/selectFDefectDetail",
        data: {
            param: details[0]
        },
        success: function (data) {
            if (data.length > 0) {
                data.forEach(function (eveData) {
                    if (eveData[0]===null || eveData[0]===""){
                        // 如果 eveData[0] 的值是 null，就跳过当前迭代
                        return;
                    }
                    // 创建新行
                    var newRow = document.createElement("tr");
                    newRow.className = "height30";

                    // 创建新单元格并设置内容
                    var cell1 = document.createElement("td");

                    cell1.textContent = eveData[0];//疵点名称
                    newRow.appendChild(cell1);

                    var cell2 = document.createElement("td");
                    cell2.textContent = eveData[1];//位置
                    newRow.appendChild(cell2);

                    var cell3 = document.createElement("td");
                    cell3.textContent = eveData[2];//米数
                    newRow.appendChild(cell3);

                    var cell4 = document.createElement("td");
                    cell4.textContent = eveData[3];//个数
                    newRow.appendChild(cell4);

                    var cell5 = document.createElement("td");
                    cell5.textContent = eveData[4];
                    newRow.appendChild(cell5);//疵点值

                    var cell6 = document.createElement("td");
                    cell6.textContent = eveData[5];//总
                    newRow.appendChild(cell6);


                    var cell8 = document.createElement("td");//对应分录的条码
                    cell8.textContent = eveData[6];//索引取的是分录第几条
                    cell8.className = "tab-content";
                    newRow.appendChild(cell8);


                    var deleteButton = document.createElement("button");
                    deleteButton.className = "delete-button";
                    deleteButton.textContent = "删除";
                    deleteButton.onclick = function() {
                        deleteRow(this);
                    };
                    var cell9 = document.createElement("td");
                    cell9.appendChild(deleteButton);
                    newRow.appendChild(cell9);

                    // 将新行添加到subTbody中
                    subTbody.appendChild(newRow);

                    function deleteRow(button) {
                        // 获取按钮所在的行
                        var row = button.parentNode.parentNode;

                        // 从表格中移除该行
                        row.parentNode.removeChild(row);
                    }
                });
            } else {
                alert("该条码不存在！");
            }
        },
        error: function (msg) {
            alert("ajax连接异常：" + msg);
        }
    });
    $.ajax({
        type: "get",
        url: "check/selectBPCheckListDetails2",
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
                    newCell.id = "mishu";
                    newCell.contentEditable = "true";


                    var newCell2 = newRow.insertCell();
                    newCell2.textContent = eveData[1];
                    newCell2.id = "juanhao";
                    newCell2.contentEditable = "true";
                    newCell2.addEventListener("input", function() {
                        var clickedRows = document.querySelectorAll(".clicked");
                        var barCode = document.getElementById("barCode").value;
                        var jcode=clickedRows[1].textContent;//卷号
                        clickedRows[2].textContent=barCode+"-"+jcode;
                    });


                    var newCell3 = newRow.insertCell();
                    newCell3.textContent = eveData[2];
                    newCell3.id = "qrcode";
                    var newCell4 = newRow.insertCell();
                    newCell4.textContent = eveData[5];
                    newCell4.id = "mianliaowarn";
                    newCell4.contentEditable = "true";

                    var newCell5 = newRow.insertCell();
                    newCell5.textContent = eveData[4];
                    newCell5.id = "actualValue_th";
                    newCell5.className = "tab-content";//实测值

                    var newCell6 = newRow.insertCell();
                    newCell6.textContent = eveData[5];
                    newCell6.id = "pcsNum_th";
                    newCell6.className = "tab-content";//份数


                    var newCell7 = newRow.insertCell();
                    newCell7.textContent = eveData[6];
                    newCell7.id = "textValue_th";
                    newCell7.className = "tab-content";//纬弓/纬斜高度

                    var newCell8 = newRow.insertCell();
                    newCell8.textContent = eveData[7];
                    newCell8.id = "doorWidthAll1_th";
                    newCell8.className = "tab-content";//全门幅1

                    var newCell9 = newRow.insertCell();
                    newCell9.textContent = eveData[8];
                    newCell9.id = "doorWidthAll2_th";
                    newCell9.className = "tab-content";//全门幅2

                    var newCell10 = newRow.insertCell();
                    newCell10.textContent = eveData[9];
                    newCell10.id = "doorWidthAll3_th";
                    newCell10.className = "tab-content";//全门幅3

                    var newCell11 = newRow.insertCell();
                    newCell11.textContent = eveData[10];
                    newCell11.id = "doorWidthAvailable1_th";
                    newCell11.className = "tab-content";//有效门幅1

                    var newCell12 = newRow.insertCell();
                    newCell12.textContent = eveData[11];
                    newCell12.id = "doorWidthAvailable2_th";
                    newCell12.className = "tab-content";//有效门幅2

                    var newCell13 = newRow.insertCell();
                    newCell13.textContent = eveData[12];
                    newCell13.id = "doorWidthAvailable3_th";
                    newCell13.className = "tab-content";//有效门幅3

                    var newCell14 = newRow.insertCell();
                    newCell14.textContent = eveData[13];
                    newCell14.id = "remark_th";
                    // newCell14.className = "tab-content";//备注

                    var newCell15 = newRow.insertCell();
                    newCell15.textContent = eveData[14];
                    newCell15.id = "isPass_th";
                    newCell15.className = "tab-content";//卷合格判定

                    var newCell16 = newRow.insertCell();
                    if (eveData[15]==="符合"){
                        newCell16.textContent = true;
                    }
                    // var bol = eveData[15] === "符合";
                    // newCell16.textContent = bol;
                    newCell16.id = "isAndExample_th";
                    newCell16.className = "tab-content";//与参考样 符合/不符合

                    var newCell17 = newRow.insertCell();
                    newCell17.textContent = eveData[16];
                    newCell17.id = "andExample_th";
                    newCell17.className = "tab-content";//与参考样值

                    var newCell18 = newRow.insertCell();
                    if (eveData[17]==="符合"){
                        newCell18.textContent = true;
                    }
                    newCell18.id = "isJNBZC_th";
                    newCell18.className = "tab-content";//卷内边中差 符合/不符合

                    var newCell19 = newRow.insertCell();
                    newCell19.textContent = eveData[18];
                    newCell19.id = "JNBZC_th";
                    newCell19.className = "tab-content";//卷内边中差值

                    var newCell20 = newRow.insertCell();
                    if (eveData[19]==="符合"){
                        newCell20.textContent = true;
                    }
                    newCell20.id = "isJNTWC_th";
                    newCell20.className = "tab-content";//卷内边尾差 符合/不符合

                    var newCell21 = newRow.insertCell();
                    newCell21.textContent = eveData[20];
                    newCell21.id = "JNTWC_th";
                    newCell21.className = "tab-content";//卷内边尾差值

                    var newCell22 = newRow.insertCell();
                    newCell22.textContent = eveData[21];
                    newCell22.id = "Fentryid";
                    newCell22.className = "tab-content";//分录id


                    newCell.addEventListener("click", cellsClick);
                    newCell2.addEventListener("click", cellsClick);
                    newCell3.addEventListener("click", cellsClick);
                    newCell4.addEventListener("click", cellsClick);
                    newCell14.addEventListener("click", cellsClick);
                    function cellsClick(){
                        const disable1 = $("#disable1");//jquery写法 id选择器
                        disable1.find("input, textarea, select").prop("disabled", false); // 禁用 disable1 内的所有表单元素 如 input、textarea、select 等
                        const disable2 = $("#disable2");
                        disable2.find("input, textarea, select").prop("disabled", false);

                        resetTableColors();// 取消其他行的深蓝色
                        //标记点击行的数据添加深蓝色
                        addClickedClass(newCell, newCell2, newCell3, newCell4, newCell5, newCell6,
                            newCell7, newCell8, newCell9, newCell10, newCell11, newCell12, newCell13,
                            newCell14, newCell15, newCell16, newCell17, newCell18, newCell19, newCell20, newCell21,newCell22);//给界面绑定值
                        getValueTh(newCell5, newCell6,
                            newCell7, newCell8, newCell9, newCell10, newCell11, newCell12, newCell13,
                            newCell14, newCell15, newCell16, newCell17, newCell18, newCell19, newCell20, newCell21,newCell22);
                        qrcodeNuber=newCell3.textContent;//获取选中行的二维码号

                        $("#sub-table-body tr").each(function() {
                            if($(this).find("td:eq(6)").text() === qrcodeNuber){
                                $(this).show();
                            }else
                            {
                                $(this).hide();
                            }
                        });

                    }


                    newCell.addEventListener("focus", function () {
                        setNumberInput(this);
                    });
                    newCell4.addEventListener("focus", function () {
                        setNumberInput(this);
                    });



                    function getValueTh() {//arguments就是形参 这里arguments[0]指cell5实测值

                        $("#actualValue").val(arguments[0].textContent);
                        $("#pcsNum").val(arguments[1].textContent);
                        $("#textValue").val(arguments[2].textContent);
                        $("#doorWidthAll1").val(arguments[3].textContent);
                        $("#doorWidthAll2").val(arguments[4].textContent);
                        $("#doorWidthAll3").val(arguments[5].textContent);
                        $("#doorWidthAvailable1").val(arguments[6].textContent);
                        $("#doorWidthAvailable2").val(arguments[7].textContent);
                        $("#doorWidthAvailable3").val(arguments[8].textContent);
                        $("#remark").val(arguments[9].textContent);
                        $("#isPass").val(arguments[10].textContent);
                        // var isAndExample = document.getElementById('isAndExample');
                        // isAndExample.checked = arguments[11].textContent;

                        $("#isAndExample").prop("checked", arguments[11].textContent === "true");
                        $("#andExample").val(arguments[12].textContent);
                        $("#isJNBZC").prop("checked", arguments[13].textContent === "true");
                        $("#JNBZC").val(arguments[14].textContent);
                        $("#isJNTWC").prop("checked", arguments[15].textContent === "true");
                        $("#JNTWC").val(arguments[16].textContent);
                    }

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

                    function addClickedClass() {//arguments就是形参，是刚刚addClickedClass标记的值
                        for (var i = 0; i < arguments.length; i++) {
                            arguments[i].classList.add('clicked'); // 单击时添加深蓝色
                        }
                    }


                });
                calculateSum();
                code = data[0][2].substring(0,data[0][2].lastIndexOf("-"));
            } else {
                alert("成坯检验单不存在！");
                calculateSum();
            }
        },
        error: function (msg) {
            alert("ajax连接异常：" + msg);
        }
    });
}

$.ajax({
    type: "get",
    url: "check/checker2",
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

var recordCD = document.getElementById("recordCD");
// 绑定记录疵点按钮点击事件
recordCD.addEventListener("click", function() {
    openRecordCD();
});

var recordCDPopup = null; // 用于存储当前弹出窗口的引用

// 打开疵点明细，记录疵点
function openRecordCD() {
    var deepBlueRows = document.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行

    if(deepBlueRows.length <= 0) {
        alert("未选择行！");
        return;
    }


    if (recordCDPopup !== null && !recordCDPopup.closed) {
        recordCDPopup.close();
        recordCDPopup = null; // 将窗口引用置为空
    }

    mainTable.classList.add("tab-content");
    subTable.classList.remove("tab-content");

    popupCounter++;
    var left = (window.innerWidth - 800) / 2; // 800是新窗口的宽度
    var top = (window.innerHeight - 600) / 2; // 600是新窗口的高度
    recordCDPopup = window.open('URL2', '疵点明细' + popupCounter, 'width=850, height=580, left=' + left + ', top=' + top);
    var popupDocument = recordCDPopup.document;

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
        "    <title>疵点明细</title>\n" +
        "    <script src=\"/js/jquery-1.9.1.min.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/jquery.nicescroll.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/HUpages.js\" type=\"text/javascript\"></script>\n" +
        "    <script src=\"/js/common.js\" type=\"text/javascript\"></script>" +
        "</h1>");

    var buttonDiv = popupDocument.createElement("div");
    buttonDiv.className = "operation mb15";
    buttonDiv.style.overflow = "auto";

    var jytpye2 = $("#jytpye").val();
    if (jytpye2 === "数码印花"){
        var buttonSBF = popupDocument.createElement("button");
        buttonSBF.className = "btn button_btn btn-info margin";
        buttonSBF.type = "button";
        buttonSBF.textContent = "色不符";
        buttonSBF.addEventListener("click",function () {
            setNumberInput(buttonSBF);
        });

        var buttonXTY = popupDocument.createElement("button");
        buttonXTY.className = "btn button_btn btn-info margin";
        buttonXTY.type = "button";
        buttonXTY.textContent = "线头印";
        buttonXTY.addEventListener("click",function () {
            setNumberInput(buttonXTY);
        });

        var buttonJB = popupDocument.createElement("button");
        buttonJB.className = "btn button_btn btn-info margin";
        buttonJB.type = "button";
        buttonJB.textContent = "浆斑";
        buttonJB.addEventListener("click",function () {
            setNumberInput(buttonJB);
        });

        var buttonDM = popupDocument.createElement("button");
        buttonDM.className = "btn button_btn btn-info margin";
        buttonDM.type = "button";
        buttonDM.textContent = "滴墨";
        buttonDM.addEventListener("click",function () {
            setNumberInput(buttonDM);
        });

        var buttonPYSZ = popupDocument.createElement("button");
        buttonPYSZ.className = "btn button_btn btn-info margin";
        buttonPYSZ.type = "button";
        buttonPYSZ.textContent = "喷印水渍";
        buttonPYSZ.addEventListener("click",function () {
            setNumberInput(buttonPYSZ);
        });

        var buttonWZ = popupDocument.createElement("button");
        buttonWZ.className = "btn button_btn btn-info margin";
        buttonWZ.type = "button";
        buttonWZ.textContent = "污渍";
        buttonWZ.addEventListener("click",function () {
            setNumberInput(buttonWZ);
        });

        var buttonCS = popupDocument.createElement("button");
        buttonCS.className = "btn button_btn btn-info margin";
        buttonCS.type = "button";
        buttonCS.textContent = "抽丝";
        buttonCS.addEventListener("click",function () {
            setNumberInput(buttonCS);
        });

        var buttonBZY = popupDocument.createElement("button");
        buttonBZY.className = "btn button_btn btn-info margin";
        buttonBZY.type = "button";
        buttonBZY.textContent = "白绉印";
        buttonBZY.addEventListener("click",function () {
            setNumberInput(buttonBZY);
        });

        var buttonDT = popupDocument.createElement("button");
        buttonDT.className = "btn button_btn btn-info margin";
        buttonDT.type = "button";
        buttonDT.textContent = "堵头";
        buttonDT.addEventListener("click",function () {
            setNumberInput(buttonDT);
        });

        var buttonPASSBJ = popupDocument.createElement("button");
        buttonPASSBJ.className = "btn button_btn btn-info margin";
        buttonPASSBJ.type = "button";
        buttonPASSBJ.textContent = "PASS/步进";
        buttonPASSBJ.addEventListener("click",function () {
            setNumberInput(buttonPASSBJ);
        });

        var buttonPB = popupDocument.createElement("button");
        buttonPB.className = "btn button_btn btn-info margin";
        buttonPB.type = "button";
        buttonPB.textContent = "破边";
        buttonPB.addEventListener("click",function () {
            setNumberInput(buttonPB);
        });

        var buttonTCD = popupDocument.createElement("button");
        buttonTCD.className = "btn button_btn btn-info margin";
        buttonTCD.type = "button";
        buttonTCD.textContent = "停车档";
        buttonTCD.addEventListener("click",function () {
            setNumberInput(buttonTCD);
        });

        var buttonCW = popupDocument.createElement("button");
        buttonCW.className = "btn button_btn btn-info margin";
        buttonCW.type = "button";
        buttonCW.textContent = "错位";
        buttonCW.addEventListener("click",function () {
            setNumberInput(buttonCW);
        });

        var buttonHDSZ = popupDocument.createElement("button");
        buttonHDSZ.className = "btn button_btn btn-info margin";
        buttonHDSZ.type = "button";
        buttonHDSZ.textContent = "后道水渍";
        buttonHDSZ.addEventListener("click",function () {
            setNumberInput(buttonHDSZ);
        });

        var buttonCSHS = popupDocument.createElement("button");
        buttonCSHS.className = "btn button_btn btn-info margin";
        buttonCSHS.type = "button";
        buttonCSHS.textContent = "擦伤/灰伤";
        buttonCSHS.addEventListener("click",function () {
            setNumberInput(buttonCSHS);
        });

        var buttonPD = popupDocument.createElement("button");
        buttonPD.className = "btn button_btn btn-info margin";
        buttonPD.type = "button";
        buttonPD.textContent = "破洞";
        buttonPD.addEventListener("click",function () {
            setNumberInput(buttonPD);
        });

        var buttonPL = popupDocument.createElement("button");
        buttonPL.className = "btn button_btn btn-info margin";
        buttonPL.type = "button";
        buttonPL.textContent = "纰裂";
        buttonPL.addEventListener("click",function () {
            setNumberInput(buttonPL);
        });

        var buttonSBJ = popupDocument.createElement("button");
        buttonSBJ.className = "btn button_btn btn-info margin";
        buttonSBJ.type = "button";
        buttonSBJ.textContent = "色不匀";
        buttonSBJ.addEventListener("click",function () {
            setNumberInput(buttonSBJ);
        });

        var buttonTZ = popupDocument.createElement("button");
        buttonTZ.className = "btn button_btn btn-info margin";
        buttonTZ.type = "button";
        buttonTZ.textContent = "脱针";
        buttonTZ.addEventListener("click",function () {
            setNumberInput(buttonTZ);
        });

        var buttonZJ = popupDocument.createElement("button");
        buttonZJ.className = "btn button_btn btn-info margin";
        buttonZJ.type = "button";
        buttonZJ.textContent = "针进";
        buttonZJ.addEventListener("click",function () {
            setNumberInput(buttonZJ);
        });

        var buttonFKY = popupDocument.createElement("button");
        buttonFKY.className = "btn button_btn btn-info margin";
        buttonFKY.type = "button";
        buttonFKY.textContent = "风孔印";
        buttonFKY.addEventListener("click",function () {
            setNumberInput(buttonFKY);
        });

        var buttonDJDW = popupDocument.createElement("button");
        buttonDJDW.className = "btn button_btn btn-info margin";
        buttonDJDW.type = "button";
        buttonDJDW.textContent = "断经/断纬";
        buttonDJDW.addEventListener("click",function () {
            setNumberInput(buttonDJDW);
        });

        var buttonCJCW = popupDocument.createElement("button");
        buttonCJCW.className = "btn button_btn btn-info margin";
        buttonCJCW.type = "button";
        buttonCJCW.textContent = "粗经/粗纬";
        buttonCJCW.addEventListener("click",function () {
            setNumberInput(buttonCJCW);
        });

        var buttonKJJ = popupDocument.createElement("button");
        buttonKJJ.className = "btn button_btn btn-info margin";
        buttonKJJ.type = "button";
        buttonKJJ.textContent = "宽急经";
        buttonKJJ.addEventListener("click",function () {
            setNumberInput(buttonKJJ);
        });

        var buttonLS = popupDocument.createElement("button");
        buttonLS.className = "btn button_btn btn-info margin";
        buttonLS.type = "button";
        buttonLS.textContent = "亮丝";
        buttonLS.addEventListener("click",function () {
            setNumberInput(buttonLS);
        });

        var buttonJZ = popupDocument.createElement("button");
        buttonJZ.className = "btn button_btn btn-info margin";
        buttonJZ.type = "button";
        buttonJZ.textContent = "结子";
        buttonJZ.addEventListener("click",function () {
            setNumberInput(buttonJZ);
        });

        var buttonHD = popupDocument.createElement("button");
        buttonHD.className = "btn button_btn btn-info margin";
        buttonHD.type = "button";
        buttonHD.textContent = "横档";
        buttonHD.addEventListener("click",function () {
            setNumberInput(buttonHD);
        });

        var buttonSC = popupDocument.createElement("button");
        buttonSC.className = "btn button_btn btn-info margin";
        buttonSC.type = "button";
        buttonSC.textContent = "碎糙";
        buttonSC.addEventListener("click",function () {
            setNumberInput(buttonSC);
        });

        var buttonJBY = popupDocument.createElement("button");
        buttonJBY.className = "btn button_btn btn-info margin";
        buttonJBY.type = "button";
        buttonJBY.textContent = "接版印";
        buttonJBY.addEventListener("click",function () {
            setNumberInput(buttonJBY);
        });

        var buttonCXJ = popupDocument.createElement("button");
        buttonCXJ.className = "btn button_btn btn-info margin";
        buttonCXJ.type = "button";
        buttonCXJ.textContent = "粗细茎";
        buttonCXJ.addEventListener("click",function () {
            setNumberInput(buttonCXJ);
        });

        var buttonSQB = popupDocument.createElement("button");
        buttonSQB.className = "btn button_btn btn-info margin";
        buttonSQB.type = "button";
        buttonSQB.textContent = "深浅档";
        buttonSQB.addEventListener("click",function () {
            setNumberInput(buttonSQB);
        });

        var buttonDDY = popupDocument.createElement("button");
        buttonDDY.className = "btn button_btn btn-info margin";
        buttonDDY.type = "button";
        buttonDDY.textContent = "导带印";
        buttonDDY.addEventListener("click",function () {
            setNumberInput(buttonDDY);
        });

        var buttonSL = popupDocument.createElement("button");
        buttonSL.className = "btn button_btn btn-info margin";
        buttonSL.type = "button";
        buttonSL.textContent = "塞牢";
        buttonSL.addEventListener("click",function () {
            setNumberInput(buttonSL);
        });

        var buttonBD = popupDocument.createElement("button");
        buttonBD.className = "btn button_btn btn-info margin";
        buttonBD.type = "button";
        buttonBD.textContent = "白点";
        buttonBD.addEventListener("click",function () {
            setNumberInput(buttonBD);
        });

        var buttonSJZY = popupDocument.createElement("button");
        buttonSJZY.className = "btn button_btn btn-info margin";
        buttonSJZY.type = "button";
        buttonSJZY.textContent = "上浆皱印";
        buttonSJZY.addEventListener("click",function () {
            setNumberInput(buttonSJZY);
        });

        var buttonHDZY = popupDocument.createElement("button");
        buttonHDZY.className = "btn button_btn btn-info margin";
        buttonHDZY.type = "button";
        buttonHDZY.textContent = "后道皱印";
        buttonHDZY.addEventListener("click",function () {
            setNumberInput(buttonHDZY);
        });

        var buttonPYZS = popupDocument.createElement("button");
        buttonPYZS.className = "btn button_btn btn-info margin";
        buttonPYZS.type = "button";
        buttonPYZS.textContent = "喷印沾色";
        buttonPYZS.addEventListener("click",function () {
            setNumberInput(buttonPYZS);
        });

        var buttonHDZS = popupDocument.createElement("button");
        buttonHDZS.className = "btn button_btn btn-info margin";
        buttonHDZS.type = "button";
        buttonHDZS.textContent = "后道沾色";
        buttonHDZS.addEventListener("click",function () {
            setNumberInput(buttonHDZS);
        });

        var buttonFS = popupDocument.createElement("button");
        buttonFS.className = "btn button_btn btn-info margin";
        buttonFS.type = "button";
        buttonFS.textContent = "翻丝";
        buttonFS.addEventListener("click",function () {
            setNumberInput(buttonFS);
        });

        var buttonDJ = popupDocument.createElement("button");
        buttonDJ.className = "btn button_btn btn-info margin";
        buttonDJ.type = "button";
        buttonDJ.textContent = "吊角";
        buttonDJ.addEventListener("click",function () {
            setNumberInput(buttonDJ);
        });

        var buttonWQ = popupDocument.createElement("button");
        buttonWQ.className = "btn button_btn btn-info margin";
        buttonWQ.type = "button";
        buttonWQ.textContent = "弯曲";
        buttonWQ.addEventListener("click",function () {
            setNumberInput(buttonWQ);
        });
        var buttonCPT = popupDocument.createElement("button");
        buttonCPT.className = "btn button_btn btn-info margin";
        buttonCPT.type = "button";
        buttonCPT.textContent = "擦喷头";
        buttonCPT.addEventListener("click",function () {
            setNumberInput(buttonCPT);
        });

        var buttonHY = popupDocument.createElement("button");
        buttonHY.className = "btn button_btn btn-info margin";
        buttonHY.type = "button";
        buttonHY.textContent = "划印";
        buttonHY.addEventListener("click",function () {
            setNumberInput(buttonHY);
        });

        var buttonSZ = popupDocument.createElement("button");
        buttonSZ.className = "btn button_btn btn-info margin";
        buttonSZ.type = "button";
        buttonSZ.textContent = "碎绉";
        buttonSZ.addEventListener("click",function () {
            setNumberInput(buttonSZ);
        });

        var buttonYS = popupDocument.createElement("button");
        buttonYS.className = "btn button_btn btn-info margin";
        buttonYS.type = "button";
        buttonYS.textContent = "油丝";
        buttonYS.addEventListener("click",function () {
            setNumberInput(buttonYS);
        });

        //把创建的元素放到div
        buttonDiv.appendChild(buttonSBF);
        buttonDiv.appendChild(buttonXTY);
        buttonDiv.appendChild(buttonJB);
        buttonDiv.appendChild(buttonDM);
        buttonDiv.appendChild(buttonPYSZ);
        buttonDiv.appendChild(buttonWZ);
        buttonDiv.appendChild(buttonCS);
        buttonDiv.appendChild(buttonBZY);
        buttonDiv.appendChild(buttonDT);
        buttonDiv.appendChild(buttonPASSBJ);
        buttonDiv.appendChild(buttonPB);
        buttonDiv.appendChild(buttonTCD);
        buttonDiv.appendChild(buttonCW);
        buttonDiv.appendChild(buttonHDSZ);
        buttonDiv.appendChild(buttonCSHS);
        buttonDiv.appendChild(buttonPD);
        buttonDiv.appendChild(buttonPL);
        buttonDiv.appendChild(buttonSBJ);
        buttonDiv.appendChild(buttonTZ);
        buttonDiv.appendChild(buttonZJ);
        buttonDiv.appendChild(buttonFKY);
        buttonDiv.appendChild(buttonDJDW);
        buttonDiv.appendChild(buttonCJCW);
        buttonDiv.appendChild(buttonKJJ);
        buttonDiv.appendChild(buttonLS);
        buttonDiv.appendChild(buttonJZ);
        buttonDiv.appendChild(buttonHD);
        buttonDiv.appendChild(buttonSC);
        buttonDiv.appendChild(buttonJBY);
        buttonDiv.appendChild(buttonCXJ);
        buttonDiv.appendChild(buttonSQB);
        buttonDiv.appendChild(buttonDDY);
        buttonDiv.appendChild(buttonSL);
        buttonDiv.appendChild(buttonBD);
        buttonDiv.appendChild(buttonSJZY);
        buttonDiv.appendChild(buttonHDZY);
        buttonDiv.appendChild(buttonPYZS);
        buttonDiv.appendChild(buttonHDZS);
        buttonDiv.appendChild(buttonFS);
        buttonDiv.appendChild(buttonWQ);
        buttonDiv.appendChild(buttonDJ);
        buttonDiv.appendChild(buttonCPT);
        buttonDiv.appendChild(buttonHY);
        buttonDiv.appendChild(buttonSZ);
        buttonDiv.appendChild(buttonYS);

    }else{
        var buttonSBF = popupDocument.createElement("button");
        buttonSBF.className = "btn button_btn btn-info margin";
        buttonSBF.type = "button";
        buttonSBF.textContent = "断经/断纬";
        buttonSBF.addEventListener("click",function () {
            setNumberInput(buttonSBF);
        });

        var buttonXTY = popupDocument.createElement("button");
        buttonXTY.className = "btn button_btn btn-info margin";
        buttonXTY.type = "button";
        buttonXTY.textContent = "亮丝";
        buttonXTY.addEventListener("click",function () {
            setNumberInput(buttonXTY);
        });

        var buttonJB = popupDocument.createElement("button");
        buttonJB.className = "btn button_btn btn-info margin";
        buttonJB.type = "button";
        buttonJB.textContent = "粗经/粗纬";
        buttonJB.addEventListener("click",function () {
            setNumberInput(buttonJB);
        });
        var buttonPYSZ = popupDocument.createElement("button");
        buttonPYSZ.className = "btn button_btn btn-info margin";
        buttonPYSZ.type = "button";
        buttonPYSZ.textContent = "脱针/针进";
        buttonPYSZ.addEventListener("click",function () {
            setNumberInput(buttonPYSZ);
        });

        var buttonWZ = popupDocument.createElement("button");
        buttonWZ.className = "btn button_btn btn-info margin";
        buttonWZ.type = "button";
        buttonWZ.textContent = "勾丝";
        buttonWZ.addEventListener("click",function () {
            setNumberInput(buttonWZ);
        });

        var buttonCS = popupDocument.createElement("button");
        buttonCS.className = "btn button_btn btn-info margin";
        buttonCS.type = "button";
        buttonCS.textContent = "色花";
        buttonCS.addEventListener("click",function () {
            setNumberInput(buttonCS);
        });

        var buttonBZY = popupDocument.createElement("button");
        buttonBZY.className = "btn button_btn btn-info margin";
        buttonBZY.type = "button";
        buttonBZY.textContent = "色渍/色点";
        buttonBZY.addEventListener("click",function () {
            setNumberInput(buttonBZY);
        });

        var buttonDT = popupDocument.createElement("button");
        buttonDT.className = "btn button_btn btn-info margin";
        buttonDT.type = "button";
        buttonDT.textContent = "色档";
        buttonDT.addEventListener("click",function () {
            setNumberInput(buttonDT);
        });

        var buttonPASSBJ = popupDocument.createElement("button");
        buttonPASSBJ.className = "btn button_btn btn-info margin";
        buttonPASSBJ.type = "button";
        buttonPASSBJ.textContent = "皱痕";
        buttonPASSBJ.addEventListener("click",function () {
            setNumberInput(buttonPASSBJ);
        });

        var buttonPB = popupDocument.createElement("button");
        buttonPB.className = "btn button_btn btn-info margin";
        buttonPB.type = "button";
        buttonPB.textContent = "横档";
        buttonPB.addEventListener("click",function () {
            setNumberInput(buttonPB);
        });

        var buttonTCD = popupDocument.createElement("button");
        buttonTCD.className = "btn button_btn btn-info margin";
        buttonTCD.type = "button";
        buttonTCD.textContent = "擦伤";
        buttonTCD.addEventListener("click",function () {
            setNumberInput(buttonTCD);
        });

        var buttonCW = popupDocument.createElement("button");
        buttonCW.className = "btn button_btn btn-info margin";
        buttonCW.type = "button";
        buttonCW.textContent = "粗节";
        buttonCW.addEventListener("click",function () {
            setNumberInput(buttonCW);
        });

        var buttonHDSZ = popupDocument.createElement("button");
        buttonHDSZ.className = "btn button_btn btn-info margin";
        buttonHDSZ.type = "button";
        buttonHDSZ.textContent = "碎糙";
        buttonHDSZ.addEventListener("click",function () {
            setNumberInput(buttonHDSZ);
        });

        var buttonCSHS = popupDocument.createElement("button");
        buttonCSHS.className = "btn button_btn btn-info margin";
        buttonCSHS.type = "button";
        buttonCSHS.textContent = "污渍";
        buttonCSHS.addEventListener("click",function () {
            setNumberInput(buttonCSHS);
        });

        var buttonPD = popupDocument.createElement("button");
        buttonPD.className = "btn button_btn btn-info margin";
        buttonPD.type = "button";
        buttonPD.textContent = "水渍";
        buttonPD.addEventListener("click",function () {
            setNumberInput(buttonPD);
        });

        var buttonPL = popupDocument.createElement("button");
        buttonPL.className = "btn button_btn btn-info margin";
        buttonPL.type = "button";
        buttonPL.textContent = "破洞";
        buttonPL.addEventListener("click",function () {
            setNumberInput(buttonPL);
        });

        var buttonSBJ = popupDocument.createElement("button");
        buttonSBJ.className = "btn button_btn btn-info margin";
        buttonSBJ.type = "button";
        buttonSBJ.textContent = "破边";
        buttonSBJ.addEventListener("click",function () {
            setNumberInput(buttonSBJ);
        });

        var buttonTZ = popupDocument.createElement("button");
        buttonTZ.className = "btn button_btn btn-info margin";
        buttonTZ.type = "button";
        buttonTZ.textContent = "纰裂";
        buttonTZ.addEventListener("click",function () {
            setNumberInput(buttonTZ);
        });

        var buttonZJ = popupDocument.createElement("button");
        buttonZJ.className = "btn button_btn btn-info margin";
        buttonZJ.type = "button";
        buttonZJ.textContent = "杂丝";
        buttonZJ.addEventListener("click",function () {
            setNumberInput(buttonZJ);
        });

        var buttonYS = popupDocument.createElement("button");
        buttonYS.className = "btn button_btn btn-info margin";
        buttonYS.type = "button";
        buttonYS.textContent = "油丝";
        buttonYS.addEventListener("click",function () {
            setNumberInput(buttonYS);
        });

        var buttonBD = popupDocument.createElement("button");
        buttonBD.className = "btn button_btn btn-info margin";
        buttonBD.type = "button";
        buttonBD.textContent = "白点";
        buttonBD.addEventListener("click",function () {
            setNumberInput(buttonBD);
        });

        var buttonHS = popupDocument.createElement("button");
        buttonHS.className = "btn button_btn btn-info margin";
        buttonHS.type = "button";
        buttonHS.textContent = "灰伤";
        buttonHS.addEventListener("click",function () {
            setNumberInput(buttonHS);
        });

        var buttonQT = popupDocument.createElement("button");
        buttonQT.className = "btn button_btn btn-info margin";
        buttonQT.type = "button";
        buttonQT.textContent = "其他";
        buttonQT.addEventListener("click",function () {
            setNumberInput(buttonQT);
        });


        //把创建的元素放到div
        buttonDiv.appendChild(buttonSBF);
        buttonDiv.appendChild(buttonXTY);
        buttonDiv.appendChild(buttonJB);
        buttonDiv.appendChild(buttonPYSZ);
        buttonDiv.appendChild(buttonWZ);
        buttonDiv.appendChild(buttonCS);
        buttonDiv.appendChild(buttonBZY);
        buttonDiv.appendChild(buttonDT);
        buttonDiv.appendChild(buttonPASSBJ);
        buttonDiv.appendChild(buttonPB);
        buttonDiv.appendChild(buttonTCD);
        buttonDiv.appendChild(buttonCW);
        buttonDiv.appendChild(buttonHDSZ);
        buttonDiv.appendChild(buttonCSHS);
        buttonDiv.appendChild(buttonPD);
        buttonDiv.appendChild(buttonPL);
        buttonDiv.appendChild(buttonSBJ);
        buttonDiv.appendChild(buttonTZ);
        buttonDiv.appendChild(buttonZJ);
        buttonDiv.appendChild(buttonYS);
        buttonDiv.appendChild(buttonBD);
        buttonDiv.appendChild(buttonHS);
        buttonDiv.appendChild(buttonQT);

    }


    //下面的一排容器
    var textDiv = popupDocument.createElement("div");
    textDiv.className = "operation mb15 container block topStation";
    textDiv.style.overflow = "auto";
    var position = popupDocument.createElement("label");//位置的标签
    position.textContent = "位置";
    position.className = "margin5 containerRight topStation dymargin2";
    var positionText = popupDocument.createElement("textarea");//位置的输入框
    positionText.textContent = "";
    positionText.type="number";
    positionText.id = "positionText";
    positionText.className = "textareaNum topStation";
    activeTextBox=positionText;
    positionText.focus();
    positionText.addEventListener('click', function() {
      activeTextBox = positionText; // 设置当前活动的文本框为位置文本框
    });
    popupDocument.write("<script>document.getElementById('positionText').focus();</script>"); // 设置焦点到位置文本框

    var meter = popupDocument.createElement("label");
    meter.textContent = "米数";
    meter.className = "margin5 containerRight topStation dymargin2";
    // meter.addEventListener('mousedown', () => preventAll(event));
    var meterText = popupDocument.createElement("textarea");
    meterText.id = "meterText";
    meterText.type="number";
    meterText.className = "textareaNum topStation";
    meterText.addEventListener('click', function() {
      activeTextBox = meterText; // 设置当前活动的文本框为米数文本框
    });

    var score = popupDocument.createElement("label");
    score.textContent = "个数";
    score.className = "margin5 containerRight topStation dymargin2";
    var scoreText = popupDocument.createElement("textarea");
    scoreText.id = "geshu";
    scoreText.type="number";
    scoreText.value="1";
    scoreText.className = "textareaNum topStation";
    scoreText.addEventListener('click', function() {
        activeTextBox = scoreText; // 设置当前活动的文本框为米数文本框
    });



    textDiv.appendChild(position);
    textDiv.appendChild(positionText);


    textDiv.appendChild(meter);
    textDiv.appendChild(meterText);

    textDiv.appendChild(score);
    textDiv.appendChild(scoreText);

    popupDocument.body.appendChild(buttonDiv);
    popupDocument.body.appendChild(textDiv);

    var meterText1 = popupDocument.getElementById("meterText");
    var positionText1 = popupDocument.getElementById("positionText");
    var geshu1 = popupDocument.getElementById("geshu");
    // 创建虚拟键盘元素
    var virtualKeyboard = popupDocument.createElement("div");
    virtualKeyboard.id = "virtual-keyboard";

    // 创建键盘按钮
    var buttons = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "Delete"];

    // 添加按钮到虚拟键盘
    buttons.forEach(function(buttonText) {
      var button = popupDocument.createElement("button");
      button.textContent = buttonText;
      button.className = "keyboard-button";
      button.addEventListener('mousedown', function() {
        appendNumber(button.textContent,event);
      });

      button.addEventListener("click", function() {
        // 处理按钮点击事件
        handleKeyboardInput(buttonText);
      });
      virtualKeyboard.appendChild(button);
    });

    function appendNumber(num, event) {
      event.preventDefault(); // 阻止默认行为

      if (num === "Delete") {
        activeTextBox.value = ""; // 清空文本框
      } else {
        activeTextBox.value += num;
      }
    }

    // 将虚拟键盘添加到弹出窗口
    // popupDocument.body.appendChild(virtualKeyboard);

    // 处理虚拟键盘输入
    function handleKeyboardInput(input) {
      // 确定要将输入添加到哪个文本框中
      var targetInput;
      if (meterText1 === document.activeElement) {
        targetInput = meterText1;
      } else if (positionText1 === document.activeElement) {
        targetInput = positionText1;
      }else if (geshu1 === document.activeElement) {
        targetInput = geshu1;
      } else {
        // 如果没有活动的文本框，不执行任何操作
        return;
      }

      // 将输入添加到目标文本框中
      targetInput.value += input;
    }


    function setNumberInput(button) {
        toggleNumberKeyboardAdd();
        button.addEventListener('blur', toggleNumberKeyboardDelete);
    }
    const numberKeyboard = popupDocument.createElement('div');
    numberKeyboard.id = 'numberKeyboard';
    numberKeyboard.className = 'containerRight';
    popupDocument.body.appendChild(numberKeyboard);
    numberKeyboard.addEventListener('mousedown', () => preventAll(event));

    function toggleNumberKeyboardAdd() {
        numberKeyboard.classList.add('visible');
    }

    function toggleNumberKeyboardDelete() {
        numberKeyboard.classList.remove('visible');
    }

    function preventAll(event) {
        event.preventDefault(); // 阻止默认行为
    }

    for (let i = 1; i <= 4; i++) {//1234这4个按钮(疵点分值)
        const button = popupDocument.createElement('button');
        button.textContent = i;
        button.className = "btn-green"
        button.addEventListener('mousedown', () => preventAll(i, event));
        button.addEventListener('click', function () {
            const focusedButton = popupDocument.activeElement;//获取文档对象的聚焦对象 获取的是整个按钮
            createMistakeRows(focusedButton,button);
            meterText1.value="";
            positionText1.value="";
            geshu1.value="1";
            positionText=popupDocument.getElementById("positionText");
            positionText.focus();
            activeTextBox=positionText;
        });

        numberKeyboard.appendChild(button);
    }

    function createMistakeRows(focusedButton,button) {//点击1234这4个按钮在卷疵点信息中存数据
        // 创建新行
        var newRow = document.createElement("tr");
        newRow.className = "height30";

        // 创建新单元格并设置内容
        var cell1 = document.createElement("td");
        cell1.textContent = focusedButton.textContent;//疵点名称
        newRow.appendChild(cell1);

       var cell2 = document.createElement("td");
       cell2.textContent = positionText.value;//位置
       newRow.appendChild(cell2);

       var cell3 = document.createElement("td");
       cell3.textContent = meterText.value;//米数
       newRow.appendChild(cell3);

        var cell4 = document.createElement("td");
        cell4.textContent = scoreText.value;//个数
        newRow.appendChild(cell4);

        var cell5 = document.createElement("td");
        cell5.textContent = button.textContent;
        newRow.appendChild(cell5);//疵点值

        var cell6 = document.createElement("td");
        cell6.textContent = (Number(scoreText.value) * Number(button.textContent)).toString();//总
        newRow.appendChild(cell6);


        var cell8 = document.createElement("td");//对应分录的条码
        cell8.textContent = deepBlueRows[2].textContent;//索引取的是分录第几条
        cell8.className = "tab-content";
        newRow.appendChild(cell8);



        var deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "删除";
        deleteButton.onclick = function() {
          deleteRow(this);
        };
        var cell9 = document.createElement("td");
        cell9.appendChild(deleteButton);
        newRow.appendChild(cell9);

        // 将新行添加到subTbody中
        subTbody.appendChild(newRow);

        function deleteRow(button) {
            // 获取按钮所在的行
            var row = button.parentNode.parentNode;

            // 从表格中移除该行
            row.parentNode.removeChild(row);
        }
        function deleteRow(button) {
                // 获取按钮所在的行
                var row = button.parentNode.parentNode;

                // 从表格中移除该行
                row.parentNode.removeChild(row);
            }

    }
    calculateSum()
}

let numberInput = document.getElementById('actualValue');
//let numberInput = null;

function setNumberInput(input) {
    numberInput = input;
    toggleNumberKeyboardAdd();
    numberInput.addEventListener('blur', toggleNumberKeyboardDelete);//当输入框失去焦点的时候
}
const numberKeyboard = document.createElement('div');
numberKeyboard.id = 'numberKeyboard';
numberKeyboard.className = 'containerRight';
document.body.appendChild(numberKeyboard);
numberKeyboard.addEventListener('mousedown', () => preventAll(event));

function toggleNumberKeyboard() {
    numberKeyboard.classList.toggle('visible');
}

function toggleNumberKeyboardAdd() {
    numberKeyboard.classList.add('visible');
}

function toggleNumberKeyboardDelete() {
    numberKeyboard.classList.remove('visible');
}

function appendNumber(num, event) {
    event.preventDefault(); // 阻止默认行为
    //event.stopPropagation(); // 阻止事件冒泡，保持文本框焦点
    numberInput.value += num;
    var clickedCells = document.getElementsByClassName("clicked");
    if(numberInput.id === "actualValue"){//同步赋值给米数和份数
        clickedCells[0].textContent += num;
    }else if(numberInput.id === "pcsNum"){
        clickedCells[3].textContent += num;
    } else if(numberInput.id === "juanhao"){//表单的td跟html页签的taxt和td中的text不一样
        numberInput.textContent+= num;
    }else{
    }
}

function clearInput(event) {
    event.preventDefault(); // 阻止默认行为
    //event.stopPropagation(); // 阻止事件冒泡，保持文本框焦点
    numberInput.value = '';
    var clickedCells = document.getElementsByClassName("clicked");
    if(numberInput.id === "actualValue"){//同步赋值给米数和份数
        clickedCells[0].textContent  = '';
    }else if(numberInput.id === "pcsNum"){
        clickedCells[3].textContent  = '';
    } else if(numberInput.id === "juanhao"){//表单的td跟html页签的taxt和td中的text不一样
        numberInput.textContent="";
    }else{
    }
}

function preventAll(event) {
    event.preventDefault(); // 阻止默认行为
    //event.stopPropagation(); // 阻止事件冒泡，保持文本框焦点
}

numberInput.addEventListener('focus', toggleNumberKeyboardAdd);
numberInput.addEventListener('blur', toggleNumberKeyboardDelete);

// Dynamically create number buttons and add click event listeners
for (let i = 1; i <= 9; i++) {
    const button = document.createElement('button');
    button.textContent = i;
    button.addEventListener('mousedown', () => appendNumber(i, event));

    numberKeyboard.appendChild(button);
}

const zeroButton = document.createElement('button');
zeroButton.textContent = '0';
zeroButton.addEventListener('mousedown', () => appendNumber(0, event));
numberKeyboard.appendChild(zeroButton);

const dotButton = document.createElement('button');
dotButton.textContent = ".";
dotButton.addEventListener('mousedown', () => appendNumber(".", event));
numberKeyboard.appendChild(dotButton);

const clearButton = document.createElement('button');
clearButton.textContent = '清空';
clearButton.addEventListener('mousedown', () => clearInput(event));
numberKeyboard.appendChild(clearButton);

function setThValue(thName,headId,element) {
    var clickedCells = document.getElementsByClassName("clicked");
    for (var i = 0; i < clickedCells.length; i++) {
        if (clickedCells[i].id === thName) {
            var targetElement = clickedCells[i];
            if(element.type === 'checkbox')
            {
                targetElement.innerHTML = element.checked;
            }
            else
            {
                targetElement.innerHTML = $("#"+ headId).val();
            }
        }
    }
}

var popupDetail = null; // 用于存储当前弹出窗口的引用
var popupDetailCounter = 0;

// function printTemplate2() {
//     var deepBlueRows = document.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
//     if(deepBlueRows.length > 0) {
//         var printContent = "<h1>" +
//             "<meta charset=\"UTF-8\">\n" +
//             "    <meta name=\"viewport\"\n" +
//             "          content=\"maximum-scale=1.0,minimum-scale=1.0,user-scalable=0,width=device-width,initial-scale=1.0\"/>\n" +
//             "    <meta name=\"format-detection\" content=\"telephone=no, email=no, date=no, address=no\">\n" +
//             "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n" +
//             "    <meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black\">\n" +
//             "    <meta http-equiv=\"Content-Type\" content=\"text/html; charset=utf-8\"/>\n" +
//             "    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge,chrome=1\">\n" +
//             "    <meta name=\"format-detection\" content=\"telephone=no\">\n" +
//             "    <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n" +
//             "    <meta content=\"black\" name=\"apple-mobile-web-app-status-bar-style\">\n" +
//             "    <link href=\"/css/bksystem.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
//             "    <link href=\"/font/iconfont.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
//             "    <link href=\"/css/module.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
//             "    <link href=\"/css/pages.css\" rel=\"stylesheet\" type=\"text/css\"/>\n" +
//             "    <title>打印模板</title>\n" +
//             "    <script src=\"/js/jquery-1.9.1.min.js\" type=\"text/javascript\"></script>\n" +
//             "    <script src=\"/js/jquery.nicescroll.js\" type=\"text/javascript\"></script>\n" +
//             "    <script src=\"/js/HUpages.js\" type=\"text/javascript\"></script>\n" +
//             "    <script src=\"/js/common.js\" type=\"text/javascript\"></script>" +
//             "    <script src=\"https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js\"></script>" +
//             "</h1></body>";
//         printContent += "<label class=\"margin2\"><i class=\"iconfont\">物料号:" + $("#materialNumber").val() + "</i></label></br></br>" +
//             "<label class=\"margin2\"><i class=\"iconfont\">品名:" + $("#materialName").val() + "</i></label></br></br>" +
//             "<div class=\"left-div\"><label class=\"margin2\"><i class=\"iconfont\">颜色:" + $("#doorWidth").val() + "</i></label></br></br>" +
//             "<label class=\"margin2\"><i class=\"iconfont\">缸号:" + $("#gangNumber").val() + "</i></label></br></br>" +
//             "<label class=\"margin2\"><i class=\"iconfont\">卷号:" + deepBlueRows[1].textContent + "</i></label></br></br>" +
//             "<label class=\"margin2\"><i class=\"iconfont\">米数:" + deepBlueRows[0].textContent + "</i></label></br></br></div>";
//
//         printContent += "<div class=\"right-div\"><div id=\"qrcode\"></div></div>\n" +
//             "    <script type=\"text/javascript\">\n" +
//             "        // 准备要转换的文本\n" +
//             "        var textToEncode = \"" + deepBlueRows[2].textContent + "\";\n" +
//             "        // 获取要显示二维码的 DOM 元素\n" +
//             "        var qrcodeDiv = document.getElementById(\"qrcode\");\n" +
//             "        // 使用 qrcode-generator 库生成二维码\n" +
//             "        var qrcode = new QRCode(qrcodeDiv, {\n" +
//             "            text: textToEncode,\n" +
//             "            width: 100,\n" +
//             "            height: 100\n" +
//             "        });\n" +
//             "    </script>"
//         printContent += "</body></html>";
//
//         var popupWin = window.open('', '打印窗口', 'height=600,width=800');
//         popupWin.document.write(printContent);
//         popupWin.document.close();
//         popupWin.onload = function () {
//             popupWin.print();
//
//             popupWin.close();
//         }
//
//
//     }
//     else
//     {
//         alert("未选择行！");
//     }
// }

//打印
function printTemplate() {
    var deepBlueRows = document.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
    if(deepBlueRows.length > 0) {
        if (popupDetail !== null && !popupDetail.closed) {
            popupDetail.close();
            popupDetail = null; // 将窗口引用置为空
        }

        popupDetailCounter++;
        // 创建一个新窗口
        popupDetail = window.open('URL2', '明细打印' + popupDetailCounter, 'width=400,height=450');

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
            "    <script src=\"/js/qrcode.min.js\" type=\"text/javascript\"></script>" +
            "    <script src=\"/js/qrcode.js\" type=\"text/javascript\"></script>" +
            //"    <script src=\"https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js\"></script>" +
            "</h1><body2>");


        popupDetail.document.write("<label class=\"margin2\"><i class=\"iconfont2\">物料号:" + $("#materialNumber").val() + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">品名:" + $("#materialName").val() + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">颜色:" + $("#color").val() + $("#flNote").val() + "</i></label></br></br>" +
            "<div class=\"left-div\"><label class=\"margin2\"><i class=\"iconfont2\">缸号:" + $("#gangNumber").val() + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">卷号:" + deepBlueRows[1].textContent + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">米数:" + deepBlueRows[0].textContent + "</i></label></br></br></div>");
        popupDetail.document.write("<div id=\"qrcode\" class=\"right-div\"></div>\n" +
            "    <script type=\"text/javascript\">\n" +
            "        // 准备要转换的文本\n" +
            "        var textToEncode = \"" + deepBlueRows[2].textContent + "\";\n" +
            "        // 获取要显示二维码的 DOM 元素\n" +
            "        var qrcodeDiv = document.getElementById(\"qrcode\");\n" +
            "        // 使用 qrcode-generator 库生成二维码\n" +
            "        var qrcode = new QRCode(qrcodeDiv, {\n" +
            "            text: textToEncode,\n" +
            "            width: 100,\n" +
            "            height: 100\n" +
            "        });\n" +
            "    </script>")
        popupDetail.document.write("</body2></html>");


        // 关闭写入，触发打印
        popupDetail.document.close();

        popupDetail.onload = function () {
            popupDetail.print();
            popupDetail.close(); // 关闭窗口
        };
    }
    else
    {
        alert("未选择行！");
    }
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
//测试键盘
  // 显示键盘

var popupAllDetail = null; // 用于存储当前弹出窗口的引用
var popupAllDetailCounter = 0;
function printAll() {
    if (popupAllDetail !== null && !popupAllDetail.closed) {
        popupAllDetail.close();
        popupAllDetail = null; // 将窗口引用置为空
    }

    var allMeter = 0;
    var allfs = 0;
    $("#table-body tr").each(function() {
        var meter = $(this).find("td:eq(0)").text();
        var fs = $(this).find("td:eq(3)").text();//份数
        // allMeter = allMeter.plus(new Decimal(meter));
        // allfs = allfs.plus(new Decimal(fs));
        // 判断 meter 是否为空或 NaN，为空或 NaN 则将其置为 0
        if (meter === "" || isNaN(parseFloat(meter))) {
            meter = "0";
        }

        // 判断 fs 是否为空或 NaN，为空或 NaN 则将其置为 0
        if (fs === "" || isNaN(parseFloat(fs))) {
            fs = "0";
        }
        allMeter += parseFloat(meter);
        allfs += parseFloat(fs);

    });
    var datepart="";
    var kehu="";
    var companices="";
    var sltzd="";
    var scdd="";




    popupAllDetailCounter++;
    // 创建一个新窗口
    popupAllDetail = window.open('URL3', '明细码单' + popupAllDetailCounter, 'width=600,height=600,resizable=yes,scrollbars=yes,status=yes');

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
        //"    <script src=\"https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js\"></script>" +
        "    <script src=\"/js/qrcode.min.js\" type=\"text/javascript\"></script>" +
        "    <script src=\"/js/qrcode.js\" type=\"text/javascript\"></script>" +
        "</h1></body>");
    popupAllDetail.document.write(
        "<div class=\"zbj\"> " +
        "<div class=\"align block\" style=\"margin-bottom: 40px;\"> " +
        "<br><label class=\"margin sizelabel\"><i class=\"iconfontSmall2\" id=\"companices\">"+companices+"</i></label><br>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall2\">面料质检码单</i></label>" +
        "</div>" +
        "<div id='heji' style=\"position: absolute; top: 10px; right: 80px;\"> " +

        "</div>" +

        // "<div class=\"block2\">" +
        // "<label class=\"margin sizelabel\" id=\"scdd\"><i class=\"iconfontSmall3 \">生产订单：" + scdd + "</i></label>" +
        // "<label class=\"margin sizelabel\" id=\"kehu\"><i class=\"iconfontSmall3 \">客户：" + kehu + "</i></label>" +
        // "</div>"+
        // "<div class=\"block2\">" +
        // "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">花型描述：" + $("#flNote").val() + "</i></label>" +
        // "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">花号：" + $("#flNumber").val() + "</i></label>" +
        // "</div>"+
        // "<div class=\"block2\">" +
        // "<label class=\"margin sizelabel\" id=\"sltzd\"><i class=\"iconfontSmall3 \">收料通知单编号：" + sltzd + "</i></label>" +
        // "<label class=\"margin sizelabel\" id=\"datepart\"><i class=\"iconfontSmall3 \">日期：" + datepart + "</i></label>" +
        // "</div>"+
        // "<div class=\"block2\">" +
        // "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3\">品号：" + $("#materialNumber").val() + "</i></label>" +
        // "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3\">品名：" + $("#materialName").val() + "</i></label>" +
        // "</div>"+
        // "<div class=\"block2\">" +
        // "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3\">门幅/尺寸：" + $("#doorWidth").val() + "</i></label>" +
        // "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">辅助属性：" + $("#color").val() + "</i></label>" +
        // "</div>"+
        "<div class=\"block9\">" +
        // "<div class=\"row9\" style=\"display: flex;\">" +
        "<label class=\"margin sizelabel\" id=\"scdd\"><i class=\"iconfontSmall3 \">生产订单：" + scdd + "</i></label>" +
        "<label class=\"margin sizelabel\" id=\"kehu\"><i class=\"iconfontSmall3 \">客户：" + kehu + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">检验员：" + $('#checker option:selected').text() + "</i></label><br>" +
        // "</div>" +

        // "<div class=\"row9\" style=\"display: flex;\">" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">花型描述：" + $("#flNote").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">花号：" + $("#flNumber").val() + "</i></label><br>" +
        // "</div>" +

        "<label class=\"margin sizelabel\" id=\"sltzd\"><i class=\"iconfontSmall3 \">收料通知单编号：" + sltzd + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">计划跟踪号：" + $("#salOrderBillNo").val() + "</i></label>" +

        "<label class=\"margin sizelabel\" id=\"datepart\"><i class=\"iconfontSmall3 \">日期：" + datepart + "</i></label><br>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3\">品号：" + $("#materialNumber").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3\">品名：" + $("#materialName").val() + "</i></label><br>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3\">门幅/尺寸：" + $("#doorWidth").val() + "</i></label>" +
        "<label class=\"margin sizelabel\"><i class=\"iconfontSmall3 \">辅助属性：" + $("#color").val() + "</i></label>" +
        "</div>"+

        "<div class=\"page_content1 clearfix mb15 table-module\" style=\"overflow:auto;\">" +//
        "<table class=\"gallery table2 table_list table_striped2 table-bordered2\">" +//
        // "<table class=\"gallery table2 table_list table_striped2 table-bordered\">" +//
        "<thead>" +
        "<tr>" +
        "<th class=\"iconfontSmall2\" style=\"width: 10%;\">卷号</th>" +
        "<th class=\"iconfontSmall2\" style=\"width: 20%;\">米数</th>" +
        "<th class=\"iconfontSmall2\" style=\"width: 20%;\">份数</th>" +
        "<th class=\"iconfontSmall2\">备注</th>" +
        // "<th class=\"iconfontSmall\">备注</th>" +
        "</tr>" +
        "</thead>" +
        "<tbody id=\"t-body\">" +

        "</tbody>" +
        "</table>" +
        "</div>"+
        "<label class=\"margin\"><i id=\"Meter\" class=\"iconfont\"></i></label>"+"</div>")

    $.ajax({
        type: "get",
        url: "check/checkInfoCheckList",
        data: {
            checknumber: $("#checkNumber").val()
            // checknumber: "IQC000041",
        },
        success: function (data) {

            if (data.length > 0) {
                var indexT = String(data[0][0]).indexOf("T");
                datepart = String(data[0][0]).substring(0, indexT);
                kehu=(typeof data[0][1] === "string" ? data[0][1] : "");
                companices=(typeof data[0][2] === "string" ? data[0][2] : "");
                sltzd=(typeof data[0][3] === "string" ? data[0][3] : "");//收料通知单编号
                scdd=(typeof data[0][4] === "string" ? data[0][4] : "");//生产订单编号

                popupAllDetail.document.write(
                    "    <script type=\"text/javascript\">"+
                    "$(\"#datepart i\").text(\"日期：\" + " + JSON.stringify(datepart.toString()) + ");" +
                    "$(\"#kehu i\").text(\"客户：\" + " + JSON.stringify(kehu.toString()) + ");" +
                    "$(\"#sltzd i\").text(\"收料通知单：\" + " + JSON.stringify(sltzd.toString()) + ");" +
                    "$(\"#scdd i\").text(\"生产订单：\" + " + JSON.stringify(scdd.toString()) + ");" +
                    //"$(\"#companices\").text( " + companices + ");" +
                    "$(\"#companices\").text(\"" + companices + "\");" +

                    "    var tbody = document.getElementById(\"t-body\");"
                );

                // var allMishu = new Decimal(0);
                // 遍历每一行
                $("#mainTable #table-body tr").each(function() {
                    var mishu = $(this).find("td:eq(0)").text();
                    // var newMishu =new Decimal(mishu)
                    // allMishu = allMishu.plus(newMishu);
                    // allMeter = allMeter + Number(meter);
                    var seq = $(this).find("td:eq(1)").text();
                    var barCode = $(this).find("td:eq(2)").text();
                    var fenshu = $(this).find("td:eq(3)").text();
                    var jhgpd = $(this).find("td:eq(13)").text();

                    popupAllDetail.document.write(
                        "// 创建新行\n" +
                        "var newRow"+seq+" = document.createElement(\"tr\");\n" +
                        "newRow"+seq+".className = \"height30\";\n" +
                        "// 创建新单元格并设置内容\n" +
                        "var cell1"+seq+" = document.createElement(\"td\");\n" +
                        "cell1"+seq+".textContent = \""+seq+"\";\n" +
                        "newRow"+seq+".appendChild(cell1"+seq+");\n" +
                        "var cell2"+seq+" = document.createElement(\"td\");\n" +
                        "cell2"+seq+".textContent = \""+mishu+"\";\n" +
                        "newRow"+seq+".appendChild(cell2"+seq+");\n" +
                        "var cell3"+seq+" = document.createElement(\"td\");\n" +
                        "cell3"+seq+".textContent = \""+fenshu+"\";\n" +
                        "newRow"+seq+".appendChild(cell3"+seq+");\n" +
                        "var cell4"+seq+" = document.createElement(\"td\");\n" +
                        "cell4"+seq+".textContent = \""+jhgpd+"\";\n" +
                        "newRow"+seq+".appendChild(cell4"+seq+");\n" +
                        // "cell4"+seq+".className = \"containerDown\"\n" +
                        // "var qrcode"+seq+" = new QRCode(cell4"+seq+", {\n" +
                        // "text: \""+barCode+"\",\n" +
                        // "width: 64,\n" +
                        // "height: 50\n" +
                        // "});\n" +
                        "newRow"+seq+".appendChild(cell4"+seq+");\n" +
                        "// 将新行添加到tbody中\n" +
                        "tbody.appendChild(newRow"+seq+");");
                });
                popupAllDetail.document.write("// 创建新行\n" +
                    "var abc = document.createElement(\"tr\");\n" +
                    "abc.className = \"height30\";\n" +
                    "// 创建新单元格并设置内容\n" +
                    "var row = document.createElement(\"td\");\n" +
                    "row.textContent = \"合计\";\n" +
                    "abc.appendChild(row);\n" +
                    "var row2 = document.createElement(\"td\");\n" +
                    "row2.textContent = \""+allMeter.toFixed(2)+"\";\n" +
                    "abc.appendChild(row2);\n" +
                    "var row3 = document.createElement(\"td\");\n" +
                    "row3.textContent = \""+allfs.toFixed(2)+"\";\n" +
                    "abc.appendChild(row3);\n" +
                    "var row4 = document.createElement(\"td\");\n" +
                    "row4.textContent = \"\";\n" +
                    "abc.appendChild(row4);\n" +
                    "abc.appendChild(row4);\n" +
                    "// 将新行添加到tbody中\n" +
                    "tbody.appendChild(abc);"
                );

                popupAllDetail.document.write(


                    "</script>"

                );

                popupAllDetail.document.write("</body></html>");

                // 关闭写入，触发打印
                // popupAllDetail.document.close();


                // popupAllDetail.onload = function () {
                //     // popupAllDetail.print();
                //     console.log("popupAllDetail加载完成！");
                // }
                setTimeout(function() {
                    popupAllDetail.print();
                }, 600);
            }
        },
        error: function (msg) {
            alert("获取检验单数据失败：" + msg);
        }
    });

}

function shuazhi() {

    var dataBody = document.getElementById("table-body");

    var x="";
    var isx="";
    var y="";
    var isy="";
    var z="";
    var isz="";


    $("#table-body tr").each(function(index) {//table-body表单的分录行tr
        // 仅处理第一行
        if (index === 0) {
            x = $(this).find("td:eq(16)").text();//与参考样
            isx = $(this).find("td:eq(15)").text();//是否与参考样
            y = $(this).find("td:eq(18)").text();//与参考样
            isy = $(this).find("td:eq(17)").text();//是否卷内边中差
            z = $(this).find("td:eq(20)").text();//卷内边中差
            isz = $(this).find("td:eq(19)").text();//是否卷内头尾差
        }else {
            $(this).find("td:eq(16)").text(x);//与参考样
            $(this).find("td:eq(15)").text(isx);//是否与参考样
            $(this).find("td:eq(18)").text(y);//与参考样
            $(this).find("td:eq(17)").text(isy);//是否卷内边中差
            $(this).find("td:eq(20)").text(z);//卷内边中差
            $(this).find("td:eq(19)").text(isz);//是否卷内头尾差
        }
    });
}

function autojuanhao() {

    var dataBody = document.getElementById("table-body");

    if(dataBody.rows.length > 0) {

        var lastRow = dataBody.rows[dataBody.rows.length - 1];//获取最后一行
        var startRow = dataBody.rows[0].cells[1].innerText;//获取第一行

        var rows = document.querySelectorAll('#table-body tr');
        // 重新排列卷号
        for (var i = 0; i < rows.length; i++) {
            rows[i].querySelector('#juanhao').innerText = parseInt(startRow) + i;
        }
    }

};

$(document).ready(function() {
    // 初始时计算总行数并显示
    $('#totalRow').text($('#table-body tr').length);

    // 监听tbody中子元素（行）的变化
    $('#table-body').on('DOMSubtreeModified', function() {
        // 更新总行数
        $('#totalRow').text($('#table-body tr').length);
    });
});


//测试打印
function printTemplate9() {
    var deepBlueRows = document.querySelectorAll(".clicked"); // 获取具有深蓝色类的所有行
    if(deepBlueRows.length > 0) {
        if (popupDetail !== null && !popupDetail.closed) {
            popupDetail.close();
            popupDetail = null; // 将窗口引用置为空
        }

        popupDetailCounter++;
        // 创建一个新窗口
        popupDetail = window.open('URL2', '明细打印' + popupDetailCounter, 'width=300,height=400');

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

            "    <script src=\"/js/qrcode.min.js\" type=\"text/javascript\"></script>" +
            "    <script src=\"/js/qrcode.js\" type=\"text/javascript\"></script>" +

            "    <script src=\"/js/jquery-1.9.1.min.js\" type=\"text/javascript\"></script>\n" +
            "    <script src=\"/js/jquery.nicescroll.js\" type=\"text/javascript\"></script>\n" +
            "    <script src=\"/js/HUpages.js\" type=\"text/javascript\"></script>\n" +
            "    <script src=\"/js/common.js\" type=\"text/javascript\"></script>" +
            //"    <script src=\"https://cdn.rawgit.com/davidshimjs/qrcodejs/gh-pages/qrcode.min.js\"></script>" +
            "</h1><body2>");


        popupDetail.document.write("<label class=\"margin2\"><i class=\"iconfont2\">物料号:" + $("#materialNumber").val() + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">品名:" + $("#materialName").val() + "</i></label></br></br>" +
            "<div class=\"left-div\"><label class=\"margin2\"><i class=\"iconfont2\">颜色:" + $("#color").val() + $("#flNote").val() + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">缸号:" + $("#gangNumber").val() + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">卷号:" + deepBlueRows[1].textContent + "</i></label></br></br>" +
            "<label class=\"margin2\"><i class=\"iconfont2\">米数:" + deepBlueRows[0].textContent + "</i></label></br></br></div>");
        popupDetail.document.write("<div id=\"qrcode\" class=\"right-div\"></div>\n" +
            "    <script type=\"text/javascript\">\n" +
            "        // 准备要转换的文本\n" +
            "        var textToEncode = \"" + deepBlueRows[2].textContent + "\";\n" +
            "        // 获取要显示二维码的 DOM 元素\n" +
            "        var qrcodeDiv = document.getElementById(\"qrcode\");\n" +
            "        // 使用 qrcode-generator 库生成二维码\n" +
            "        var qrcode = new QRCode(qrcodeDiv, {\n" +
            "            text: textToEncode,\n" +
            "            width: 100,\n" +
            "            height: 100\n" +
            "        });\n" +
            "    </script>")
        popupDetail.document.write("</body2></html>");





        popupDetail.onload = function () {
            popupDetail.print();
            popupDetail.close(); // 关闭窗口
        };
    }
    else
    {
        alert("未选择行！");
    }
}
