package com.chenmasoft.kingdeetofeishu.service;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.baomidou.mybatisplus.core.conditions.update.UpdateWrapper;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.dao.entity.Fishuform;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;

@Slf4j
@Service
public class KingdeeFormSaveSoso {
    @Autowired
    private KingdeeApi kingdeeApi;

    @Autowired
    private SelectForm selectForm;


    public JSONObject checkListSSA(Form form){
//        StringBuffer stringBuffer = new StringBuffer();
//        long startTime2 = System.currentTimeMillis();
        JSONObject resultSaveJson = kingdeeApi.kingdeeSave(form);
//        long endTime2 = System.currentTimeMillis();
//        long elapsedTime2 = endTime2 - startTime2;
//        log.info("createForm.checkList3()保存检验单接口耗时2："+elapsedTime2+"毫秒");

        JSONObject jsonObject = resultSaveJson.getJSONObject("Result").getJSONObject("ResponseStatus");
        if (jsonObject.getBoolean("IsSuccess")) {
            log.info("检验单" + form.toString() + "保存成功");
        } else {
            JSONArray jsonArray = jsonObject.getJSONArray("Errors");
            log.error("检验单" + form.toString() + "保存失败" + jsonArray.toJSONString());
        }
        return resultSaveJson;
    }



    public JSONObject purReceiveSSA(Form form){
        StringBuffer stringBuffer = new StringBuffer();
        JSONObject resultSaveJson = kingdeeApi.kingdeeSave(form);
        JSONObject jsonObject = resultSaveJson.getJSONObject("Result").getJSONObject("ResponseStatus");
        if (jsonObject.getBoolean("IsSuccess")) {
            log.info("收料通知单" + form.toString() + "保存成功");
        } else {
            JSONArray jsonArray = jsonObject.getJSONArray("Errors");
            log.error("收料通知单" + form.toString() + "保存失败" + jsonArray.toJSONString());
        }
        return resultSaveJson;
    }

    public void  barCodeSSA(Form form){

        JSONObject resultSaveJson = kingdeeApi.kingdeeSave(form);
        JSONObject jsonObject = resultSaveJson.getJSONObject("Result").getJSONObject("ResponseStatus");
        if (jsonObject.getBoolean("IsSuccess")) {
                log.info("条码" + form.toString() + "保存成功");
            String codeNumber = resultSaveJson.getJSONObject("Result").getString("Id");
            JSONObject auditcode = selectForm.auditBill2(codeNumber);

        } else {
            JSONArray jsonArray = jsonObject.getJSONArray("Errors");
            log.error("条码" + form.toString() + "保存失败" + jsonArray.toJSONString());
        }
    }

    public void  barCodeSSA2(Form form){

        JSONObject resultSaveJson = kingdeeApi.kingdeeSave(form);
        JSONObject jsonObject = resultSaveJson.getJSONObject("Result").getJSONObject("ResponseStatus");
        if (jsonObject.getBoolean("IsSuccess")) {
            log.info("自制条码" + form.toString() + "保存成功");

        } else {
            JSONArray jsonArray = jsonObject.getJSONArray("Errors");
            log.error("自制条码" + form.toString() + "保存失败" + jsonArray.toJSONString());
        }
    }

    public boolean submitForm(String number,String formID,Fishuform fishuform){


        Submit submitform = new Submit();
        submitform.setCreateOrgId(0);
        submitform.setNumbers(new ArrayList<String>() {{
            add(number);
        }});//填写单据编号
        submitform.setIds("");
//        submitform.setSelectedPostId(0);
        submitform.setNetworkCtrl("");
        Form formSubmit = new Form();
        formSubmit.setFormid(formID);//"AP_Payable"
        formSubmit.setData(submitform);

        String submitRes= kingdeeApi.kingdeeSubmit(formSubmit);
        JSONObject jsonObject=JSON.parseObject(submitRes);
        JSONObject submitJsObj=jsonObject.getJSONObject("Result").getJSONObject("ResponseStatus");
      boolean isok=  submitJsObj.getBoolean("IsSuccess");
     if(isok){
    String PayBillsubmitJsonid = submitJsObj.getJSONArray("SuccessEntitys").getJSONObject(0).getLong("Id").toString();
    String PayBillsubmitJsonname = submitJsObj.getJSONArray("SuccessEntitys").getJSONObject(0).getString("name");
    String PayBillsubmitJsonnumber = submitJsObj.getJSONArray("SuccessEntitys").getJSONObject(0).getString("Number");
         log.info(formID +number + "提交成功"+jsonObject.toJSONString());
    return true;
}else{
         JSONArray jsonArray= submitJsObj.getJSONArray("Errors");




         log.error(formID +number + "提交失败"+jsonObject.toJSONString());
         String formType=new String();

         switch (formID){
             case("AP_Payable"):
                 formType="应付单";
                 break;
             case("AP_OtherPayable"):
                 formType="其他应付单";
                 break;
         }

         return false;
     }

    }


    public boolean auditForm(String number,String formID,Fishuform fishuform) {

        Audit auditform = new Audit();
        auditform.setCreateOrgId(0);
        auditform.setNumbers(new ArrayList<String>() {{
            add(number);
        }});
        auditform.setIds("");
        auditform.setInterationFlags("");
        auditform.setNetworkCtrl("");
        auditform.setIsVerifyProcInst("");
        Form formAudit = new Form();
        formAudit.setFormid(formID);  //formID  "AP_Payable"
        formAudit.setData(auditform);

        String submitRes = kingdeeApi.kingdeeAudit(formAudit);
        JSONObject jsonObject = JSON.parseObject(submitRes);
        boolean isok = jsonObject.getJSONObject("Result").getJSONObject("ResponseStatus").getBoolean("IsSuccess");
        if (isok) {
            String PayBillSaveJsonid = jsonObject.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("SuccessEntitys").getJSONObject(0).getLong("Id").toString();
            String PayBillSaveJsonname = jsonObject.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("SuccessEntitys").getJSONObject(0).getString("name");
            String PayBillSaveJsonnumber = jsonObject.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("SuccessEntitys").getJSONObject(0).getString("Number");
            log.info(formID + number + "审核成功" + jsonObject.toJSONString());
            return true;
        } else {
            JSONArray jsonArray = jsonObject.getJSONObject("Result").getJSONObject("ResponseStatus").getJSONArray("Errors");

            log.error(formID + number + "审核失败" + jsonObject.toJSONString());

            //logUtil.saveLog(formID +"   "+number + "  审核失败"+jsonArray.toJSONString(),null,null,null,null);
            String formType = new String();
            switch (formID) {
                case ("AP_Payable"):
                    formType = "应付单";
                    break;
                case ("AP_OtherPayable"):
                    formType = "其他应付单";
                    break;
            }

            return false;
        }

    }
    }



