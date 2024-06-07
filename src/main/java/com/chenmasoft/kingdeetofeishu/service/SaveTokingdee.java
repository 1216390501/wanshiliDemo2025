package com.chenmasoft.kingdeetofeishu.service;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.UpdateWrapper;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.dao.entity.BarCodeForm;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckList;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckList2;
import com.chenmasoft.kingdeetofeishu.dao.entity.Fishuform;

import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Audit;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Form;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Submit;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Slf4j
@Service
public class SaveTokingdee {
    @Value("${feishu.approval_code_reimbursement}")
    private String approval_code_reimbursement;//报销编号
    @Value("${feishu.approval_code_payment}")
    private String approval_code_payment;//付款编号

    @Autowired
    private CreatForm creatForm;
    @Autowired
    private KingdeeFormSaveSoso kingdeeFormSaveSoso;
    @Autowired
    private KingdeeApi kingdeeApi;

    @Autowired
    private SaveFrom saveFrom;
    @Autowired
    private SelectForm selectForm;





    public JSONObject saveCheckList(CheckList checkList) {
        JSONObject joCheckListForm=  creatForm.purReceive(checkList);//提示数量校验，保存收料通知单
        JSONObject jsonObject = joCheckListForm.getJSONObject("Result").getJSONObject("ResponseStatus");
        if (jsonObject.getBoolean("IsSuccess")) {
            //检验单
            Form checkListForm=  creatForm.checkList(checkList);//返回检验单的form{“QM_InspectBill”，data}
            log.info("ZSJ检验单的form:"+JSON.toJSONString(checkListForm));
            JSONObject joCheck = kingdeeFormSaveSoso.checkListSSA(checkListForm);
            if(joCheck.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess"))
            {

                    Submit submit = new Submit();
                    submit.setIds(joCheck.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("SuccessEntitys").getJSONObject(0).getInteger("Id").toString());
                    Form formSubmit = new Form();
                    formSubmit.setFormid("QM_InspectBill");
                    formSubmit.setData(submit);
                    JSONObject resultSubmitJson = kingdeeApi.kingdeeSubmitJO(formSubmit);
                    if (resultSubmitJson.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess")) {
                        Audit audit = new Audit();
                        audit.setIds(resultSubmitJson.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("SuccessEntitys").getJSONObject(0).getInteger("Id").toString());
                        Form formAudit = new Form();
                        formAudit.setFormid("QM_InspectBill");
                        formAudit.setData(submit);
                        JSONObject resultAuditJson = kingdeeApi.kingdeeAuditJO(formAudit);
                        creatForm.saveBarCode(checkList);//反写条码主档
//                        JSONObject saveResult = saveFrom.saveReceiveBill(checkList);//反写检验单
//                        log.info("反写通知单结果是否："+saveResult.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess"));
                        return resultAuditJson;
                    } else {
                        return resultSubmitJson;
                    }

            }
            else
            {
                return joCheck;
            }
        } else {
            return joCheckListForm;
        }
    }


    public JSONObject saveCheckList2(CheckList2 checkList) {
//        JSONObject joCheckListForm = creatForm.(checkList);//提示数量校验，保存收料通知单
//        if (joCheckListForm.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess")) {
            String number = checkList.getFid();
            if (!Objects.equals(number,"自动生成")){

                selectForm.deleteBill(number);
            }
            //检验单
            Form checkListForm = creatForm.checkList2(checkList);//返回检验单的form{“QM_InspectBill”，data}
            JSONObject joCheck = kingdeeFormSaveSoso.checkListSSA(checkListForm);
            //反写条码主档，直接新建保存条码

            creatForm.saveBarCode2(checkList);
            return joCheck;
//        }else{
//            return joCheckListForm;
//        }
    }
//                Submit submit = new Submit();
//                submit.setIds(joCheck.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("SuccessEntitys").getJSONObject(0).getInteger("Id").toString());
//                Form formSubmit=new Form();
//                formSubmit.setFormid("QM_InspectBill");
//                formSubmit.setData(submit);
//                JSONObject resultSubmitJson = kingdeeApi.kingdeeSubmitJO(formSubmit);
//                if(resultSubmitJson.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess"))//审核
//                {
//                    Audit audit = new Audit();
//                    audit.setIds(resultSubmitJson.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("SuccessEntitys").getJSONObject(0).getInteger("Id").toString());
//                    Form formAudit = new Form();
//                    formAudit.setFormid("QM_InspectBill");
//                    formAudit.setData(submit);
//                    JSONObject resultAuditJson = kingdeeApi.kingdeeAuditJO(formAudit);
//                    //反写条码主档
//                    creatForm.saveBarCode(checkList);
//
////                    JSONObject saveResult = saveFrom.saveReceiveBill2(checkList);//反写通知单
////                    log.info("反写通知单结果是否："+saveResult.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess"));
//                    return resultAuditJson;
//                }else
//                {
//                    return resultSubmitJson;
//                }
//            }else
//            {
//                return joCheck;
//            }
//        } else {
//            return joCheckListForm;
//        }
//    }

    public JSONObject saveCheckList3(CheckList2 checkList) {
        String number = checkList.getFid();
        if (!Objects.equals(number,"自动生成")){
            selectForm.deleteBill(number);
        }
        //检验单
//        long startTime1 = System.currentTimeMillis();
        Form checkListForm = creatForm.checkList3(checkList);//返回检验单的form{“QM_InspectBill”，data}
//        long endTime1 = System.currentTimeMillis();
//        long elapsedTime1 = endTime1 - startTime1;
//        log.info("createForm.checkList3()创建检验单FROM耗时："+elapsedTime1+"毫秒");

//        long startTime2 = System.currentTimeMillis();
        JSONObject joCheck = kingdeeFormSaveSoso.checkListSSA(checkListForm);
//        long endTime2 = System.currentTimeMillis();
//        long elapsedTime2 = endTime2 - startTime2;
//        log.info("createForm.checkList3()保存检验单耗时："+elapsedTime2+"毫秒");

//        long startTime3 = System.currentTimeMillis();
        //查询条码，有就用已有的去修改，没有就新建保存
        creatForm.saveBarCode3(checkList);
//        long endTime3 = System.currentTimeMillis();
//        long elapsedTime3 = endTime3 - startTime3;
//        log.info("createForm.checkList3()条码保存耗时："+elapsedTime3+"毫秒");
        return joCheck;
    }

    public JSONObject SubmitAndAudit(String number) {
        long startTime1 = System.currentTimeMillis();
        JSONObject json1 = selectForm.submitBill(number);
        long endTime1 = System.currentTimeMillis();
        long elapsedTime1 = endTime1 - startTime1;
        log.info("selectForm.submitBill()提交检验单耗时："+elapsedTime1+"毫秒");

        if (json1.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess")){//审核
            long startTime2 = System.currentTimeMillis();
            JSONObject json2 = selectForm.auditBill(number);
            long endTime2 = System.currentTimeMillis();
            long elapsedTime2 = endTime2 - startTime2;
            log.info("selectForm.auditBill()审核检验单耗时："+elapsedTime2+"毫秒");
            return json2;
        }
        return json1;
    }
    public void saveBarCode(BarCodeForm barCode) {
        //检验单
        Form barCodeForm=  creatForm.barCode(barCode);
        kingdeeFormSaveSoso.barCodeSSA(barCodeForm);
    }
    public void saveBarCode2(BarCodeForm barCode) {
        //检验单
        Form barCodeForm=  creatForm.barCode2(barCode);

        kingdeeFormSaveSoso.barCodeSSA2(barCodeForm);
    }

}
