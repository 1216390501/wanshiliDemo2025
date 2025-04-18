package com.chenmasoft.kingdeetofeishu.service;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.ExecuteBillQuery;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Form;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * @ClassName SelectForm2
 * @Author ：zsj
 * @Date ：20/10/2023 4:58 pm
 * @Description：
 */
@Service
@Slf4j
public class SelectForm2 {
    @Autowired
    private KingdeeApi kingdeeApi2;
    @Autowired
    private KingdeeFormSaveSoso kingdeeFormSaveSoso;

    public JSONArray selectBar_Code(String code) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("PUR_ReceiveBill");
        executeBillQuery.setFieldKeys("FBillNo,FSupplierId.FName,FMaterialId.FNumber,FMaterialId.FName,F_WSL_EWM,FMateriaModel," +
                "FStockOrgId.FNumber,FUnitID.FNumber,FBillTypeID.FNumber,FSupplierId.FNumber,FAuxPropId,FLot.FNumber," +
                "FExtAuxUnitId.FNumber,F_SUWI_JHFZSL,FBaseUnitId.FNumber,FActReceiveQty,FID,FDetailEntity_FEntryID,F_SUWI_XSDDH,F_Colour,FMtoNo,F_SUWI_Base.FNumber,F_SUWI_PurDeptId.FNumber,FStockID.FNumber");//21业务员22业务部门23仓库
        executeBillQuery.setFilterString("F_WSL_EWM='"+code+"'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form =new Form();
        form.setFormid("PUR_ReceiveBill");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi2.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        log.info("收料通知单的数据"+jaData.toString());
        return jaData;
    }
    public JSONArray selectBar_Code2(String code) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("SFC_OperationReport");
        executeBillQuery.setFieldKeys("FMaterialId.FNumber,FMaterialId.FName,F_SUWI__YXMF2,F_SUWI__YS,F_SUWI__HH,F_SUWI__HXMS2,F_SUWI__XSDDBM");
        executeBillQuery.setFilterString("F_TXM='"+code+"'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form =new Form();
        form.setFormid("SFC_OperationReport");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi2.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        return jaData;
    }

    public JSONArray selectgxjhdata(String code) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("SFC_OperationPlanning");
        //0.工序号1.花号2.花型描述3.物料编码4.物料名称5.规格型号6.计划跟踪号
        executeBillQuery.setFieldKeys("FOperNumber,F_SUWI__HH,F_SUWI__HXMS,FProductId.FNUMBER,FProductId.Fname,FProSpecification,FMTONo,F_XSY3.FNUMBER,F_SUWI_BM.FNUMBER,F_KH,FMONumber,FReportQty");//7业务员编码8业务部门9客户10生产订单编号11汇报选单数量
        executeBillQuery.setFilterString("FBillNo ='"+code+"' and FOptCtrlCodeId.FNUMBER='OCC000001_SYS'and FSeqType='M'");//OCC000002质量+汇报 并且 是主干序列
        //executeBillQuery.setFilterString("FBillNo ='OP000017' and FOptCtrlCodeId.FNUMBER='OCC000001_SYS'");//OCC000002
        executeBillQuery.setOrderString("FOperNumber desc");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(1);
        Form form =new Form();
        form.setFormid("SFC_OperationPlanning");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi2.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        return jaData;
    }
    public JSONArray selectgxjhdata2(String code) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("SFC_OperationPlanning");
        executeBillQuery.setFieldKeys("FOperNumber,F_SUWI__HH,F_SUWI__HXMS,FProductId.FNUMBER,FProductId.Fname,FProSpecification,FMTONo,F_XSY3.FNUMBER,F_SUWI_BM.FNUMBER,F_KH,FMONumber,FReportQty");//7业务员编码8业务部门9客户
        executeBillQuery.setFilterString("FBillNo ='"+code+"' and FOptCtrlCodeId.FNUMBER='OCC000001_SYS'and FSeqType='R'");//OCC000002质量+汇报 并且 是返修序列
        //executeBillQuery.setFilterString("FBillNo ='OP000017' and FOptCtrlCodeId.FNUMBER='OCC000001_SYS'");//OCC000002
        executeBillQuery.setOrderString("FOperNumber desc");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(1);
        Form form =new Form();
        form.setFormid("SFC_OperationPlanning");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi2.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        return jaData;
    }
    public JSONArray selectgxhbdata(String param,String barcode) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("SFC_OperationReport");
        //0编号，1物料编码，2物料名称，3规格型号，4.花号，5花型类型，6销售订单编号，7条形码,8FID,9分录id,10完工数量,11辅助属性,12加工组织编码,13初始待送检数量,14检验选单数,15工序单位,16批号,17分录序号
        executeBillQuery.setFieldKeys("FBillNo,FMaterialId.Fnumber,FMaterialId.Fname,FSpecification,F_SUWI__HH,F_SUWI__HXMS2,F_SUWI__XSDDBM,F_TXM,FID,FEntity_FENTRYID,FFinishQty,FAuxPropId,FPrdOrgId.Fnumber,FWaitCheckQty,FCheckSelQty,FUnitID.Fnumber,FLot.Fnumber,FEntity_FSeq,F_JH");
//        executeBillQuery.setFilterString("FOperNumber ='"+param+"' and FSourceBillNo = '"+barcode+"' and FOperDescription='定型'");
        executeBillQuery.setFilterString("FOperNumber ='"+param+"' and FSourceBillNo = '"+barcode+"' and FQuaQty =0 and FFailQty =0 and FProcessFailQty=0 and FMaterialFailQty=0 and FWastageQty=0 and FReworkQty=0 ");
//        executeBillQuery.setFilterString("FBillNo='GXHB000062'");
        executeBillQuery.setOrderString("F_JH");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(2000);
        Form form =new Form();
        form.setFormid("SFC_OperationReport");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi2.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        return jaData;
    }
    public JSONArray selectgxhbdata2(String param,String barcode) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("SFC_OperationReport");
        //0编号，1物料编码，2物料名称，3规格型号，4.花号，5花型类型，6销售订单编号，7条形码,8FID,9分录id,10完工数量,11辅助属性,12加工组织编码,13初始待送检数量,14检验选单数,15工序单位,16批号,17分录序号
        executeBillQuery.setFieldKeys("FBillNo,FMaterialId.Fnumber,FMaterialId.Fname,FSpecification,F_SUWI__HH,F_SUWI__HXMS2,FMtoNo,F_TXM,FID,FEntity_FENTRYID,FFinishQty,FAuxPropId,FPrdOrgId.Fnumber,FWaitCheckQty,FCheckSelQty,FUnitID.Fnumber,FLot.Fnumber,FEntity_FSeq,F_JH");
        executeBillQuery.setFilterString("FOperNumber ='"+param+"' and FSourceBillNo = '"+barcode+"' and FOperDescription='定型-返修' and FQuaQty =0 and FFailQty =0 and FProcessFailQty=0 and FMaterialFailQty=0 and FWastageQty=0 and FReworkQty=0");
//        executeBillQuery.setFilterString("FBillNo='GXHB000062'");
        executeBillQuery.setOrderString("F_JH");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(2000);
        Form form =new Form();
        form.setFormid("SFC_OperationReport");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi2.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        return jaData;
    }
    public JSONArray search(String checknumber) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("QM_InspectBill");
        executeBillQuery.setFieldKeys("FCreateDate,F_VBPS_KH,FSourceOrgId.Fname,F_SLTZD1,F_SCDD1");//日期,客户,来源组织名称,收料通知单编号,生产订单编号
        executeBillQuery.setFilterString("FBillNo='"+checknumber+"'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form =new Form();
        form.setFormid("QM_InspectBill");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi2.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        return jaData;
    }
}
