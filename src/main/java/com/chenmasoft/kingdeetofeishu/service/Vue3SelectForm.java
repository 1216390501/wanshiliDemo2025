package com.chenmasoft.kingdeetofeishu.service;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.dao.entity.OperEntity.OperDetail;
import com.chenmasoft.kingdeetofeishu.dao.entity.OperEntity.OperIdList;
import com.chenmasoft.kingdeetofeishu.dao.entity.OperEntity.Parameter;
import com.chenmasoft.kingdeetofeishu.dao.entity.SetOperStatusDate;
import com.chenmasoft.kingdeetofeishu.dao.entity.Vue3ResponseData;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.ExecuteBillQuery;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Form;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
@Slf4j
public class Vue3SelectForm {

        @Autowired
        private KingdeeApi kingdeeApi;


        public JSONArray selectDate(String code) {
            ExecuteBillQuery executeBillQuery = new ExecuteBillQuery();
            executeBillQuery.setFormId("BD_MATERIAL");
            executeBillQuery.setFieldKeys("FMATERIALID");//
            executeBillQuery.setFilterString("");
            executeBillQuery.setOrderString("");
            executeBillQuery.setTopRowCount(0);
            executeBillQuery.setStartRow(0);
            executeBillQuery.setLimit(0);
            Form form = new Form();
            form.setFormid("BD_MATERIAL");
            form.setData(executeBillQuery);
            String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);
            JSONArray jaData = JSON.parseArray(barCodeJson);
            log.info("Vue3日志" + jaData.toString());
            return jaData;
        }


        public JSONObject selectEquit() {
            ExecuteBillQuery executeBillQuery = new ExecuteBillQuery();
            executeBillQuery.setFormId("PLM_ENG_EQUIPMENT");
            executeBillQuery.setFieldKeys("FName,FNumber");//
            executeBillQuery.setFilterString("FForbidStatus='A' AND FDocumentStatus ='C'");
            executeBillQuery.setOrderString("");
            executeBillQuery.setTopRowCount(0);
            executeBillQuery.setStartRow(0);
            executeBillQuery.setLimit(0);
            Form form = new Form();
            form.setFormid("PLM_ENG_EQUIPMENT");
            form.setData(executeBillQuery);
            JSONObject jsonNode = new JSONObject();
            try {
                String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);

                JSONArray jaData = JSON.parseArray(barCodeJson);
                log.info("Vue3日志设备查询数据" + jaData.toString());

                if(jaData.size()<=0){
                    jsonNode.put("code", 404);
                    jsonNode.put("data", null);
                    jsonNode.put("message", "未找到数据");
                    return jsonNode;
                }
                jsonNode.put("code", 0);
                jsonNode.put("data", jaData);
                jsonNode.put("message", "成功");
            }catch (Exception e){
                jsonNode.put("code", 404);
                jsonNode.put("data", null);
                jsonNode.put("message", e.getStackTrace().toString());
            }

            return jsonNode;
        }

    public JSONObject selectOper() {
        ExecuteBillQuery executeBillQuery = new ExecuteBillQuery();
        executeBillQuery.setFormId("BD_OPERATOR");
        executeBillQuery.setFieldKeys("FStaffId.Fname,FStaffId.FNumber");//
        executeBillQuery.setFilterString("FOperatorType ='CZG'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form = new Form();
        form.setFormid("BD_OPERATOR");
        form.setData(executeBillQuery);
        JSONObject jsonNode = new JSONObject();
        try {
            String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);

            JSONArray jaData = JSON.parseArray(barCodeJson);
            log.info("Vue3日志设备查询数据" + jaData.toString());

            if(jaData.size()<=0){
                jsonNode.put("code", 404);
                jsonNode.put("data", null);
                jsonNode.put("message", "未找到数据");
                return jsonNode;
            }
            jsonNode.put("code", 0);
            jsonNode.put("data", jaData);
            jsonNode.put("message", "成功");
        }catch (Exception e){
            jsonNode.put("code", 404);
            jsonNode.put("data", null);
            jsonNode.put("message", e.getStackTrace().toString());
        }

        return jsonNode;
    }


    /*辅助资料查询*/
    public JSONObject selectSjtype() {
        ExecuteBillQuery executeBillQuery = new ExecuteBillQuery();
        executeBillQuery.setFormId("BOS_ASSISTANTDATA_DETAIL");
        executeBillQuery.setFieldKeys("FNumber,FDataValue");//
        executeBillQuery.setFilterString("FID='64b77b1367c858' AND FForbidStatus='A' AND FDocumentStatus ='C'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form = new Form();
        form.setFormid("BOS_ASSISTANTDATA_DETAIL");
        form.setData(executeBillQuery);
        JSONObject jsonNode = new JSONObject();
        try {
            String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);

            JSONArray jaData = JSON.parseArray(barCodeJson);

            if(jaData.size()<=0){
                jsonNode.put("code", 404);
                jsonNode.put("data", null);
                jsonNode.put("message", "未找到数据");
                return jsonNode;
            }
            jsonNode.put("code", 0);
            jsonNode.put("data", jaData);
            jsonNode.put("message", "成功");
        }catch (Exception e){
            jsonNode.put("code", 404);
            jsonNode.put("data", null);
            jsonNode.put("message", e.getStackTrace().toString());
        }

        return jsonNode;
    }
    public JSONArray selectWorkshop() {
        ExecuteBillQuery executeBillQuery = new ExecuteBillQuery();
        executeBillQuery.setFormId("PLM_ENG_EQUIPMENT");
        executeBillQuery.setFieldKeys("FName,FNumber");//
        executeBillQuery.setFilterString(" FForbidStatus='A' AND FDocumentStatus ='C'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form = new Form();
        form.setFormid("PLM_ENG_EQUIPMENT");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        log.info("Vue3日志设备查询数据" + jaData.toString());
        return jaData;
    }
    public JSONObject selectEntry(String equit,String ddlx,String sccj,String pcgx) {
        // 创建一个内部的data对象
        JSONObject data = new JSONObject();
        data.put("equit", equit);
        data.put("ddlx", ddlx);
        data.put("sccj", sccj);
        data.put("pcgx", pcgx);
        // 创建一个外部的JSON对象，并将data对象放入
        JSONObject result = new JSONObject();
        result.put("data", data);
        JSONObject jsonNode = new JSONObject();
        try {

            String resultData = kingdeeApi.kingdeeDiyAPI(result);

            JSONObject jsonObject = JSON.parseObject(resultData);
            int code = jsonObject.getInteger("code");
            if (code!=0){
                jsonNode.put("code", 404);
                jsonNode.put("data", null);
                jsonNode.put("message", "数据报错，请检查日志");
                return jsonNode;
            }
            JSONArray date = jsonObject.getJSONArray("Date");
            if(date.size()<=0){
                jsonNode.put("code", 404);
                jsonNode.put("data", null);
                jsonNode.put("message", "未找到数据");
                return jsonNode;
            }
            jsonNode.put("code", 0);
            jsonNode.put("data", jsonObject.getJSONArray("Date"));
            jsonNode.put("message", "成功");
        }catch (Exception e){
            jsonNode.put("code", 404);
            jsonNode.put("data", null);
            jsonNode.put("message", e.toString());
        }


        return jsonNode;
    }

    public JSONObject selectEntry2(String equit,String ddlx,String sccj,String pcgx) {
        // 创建一个内部的data对象
        JSONObject data = new JSONObject();
        data.put("equit", equit);
        data.put("ddlx", ddlx);
        data.put("sccj", sccj);
        data.put("pcgx", pcgx);

        // 创建一个外部的JSON对象，并将data对象放入
        JSONObject result = new JSONObject();
        result.put("data", data);
        JSONObject jsonNode = new JSONObject();
        try {

            String resultData="";
            log.info("pcgx工序" + pcgx);

            if("上浆".equals(pcgx)) {
                resultData = kingdeeApi.kingdeeDiyAPI2(result);

            }else {
                resultData = kingdeeApi.kingdeeDHAPI(result);
            }

                JSONObject jsonObject = JSON.parseObject(resultData);
            int code = jsonObject.getInteger("code");
            if (code!=0){
                jsonNode.put("code", 404);
                jsonNode.put("data", null);
                jsonNode.put("message", "数据报错，请检查日志");
                return jsonNode;
            }
            JSONArray date = jsonObject.getJSONArray("Date");
            if(date.size()<=0){
                jsonNode.put("code", 404);
                jsonNode.put("data", null);
                jsonNode.put("message", "未找到数据");
                return jsonNode;
            }
            jsonNode.put("code", 0);
            jsonNode.put("data", jsonObject.getJSONArray("Date"));
            jsonNode.put("message", "成功");
        }catch (Exception e){
            jsonNode.put("code", 404);
            jsonNode.put("data", null);
            jsonNode.put("message", e.toString());
        }


        return jsonNode;
    }
    public JSONArray selectEntry3(String equit) {
        ExecuteBillQuery executeBillQuery = new ExecuteBillQuery();
        executeBillQuery.setFormId("SFC_OperationPlanning");
        executeBillQuery.setFieldKeys("FBillNo,FMONumber,FEquipmentId.FNUMBER,FOperNumber,F_SUWI__KHJC,F_SUWI_BM.Fname,F_XSY3.Fname,FProductId.FNumber,FProductName,F_SUWI__YXMF ,F_SUWI__HH1,F_SUWI__HXMS1");//
        executeBillQuery.setFilterString("FEquipmentId.FNUMBER='"+equit+"' and F_isProduction=1");//设备和是否排产
        executeBillQuery.setOrderString("FOperPlanStartTime ASC");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form = new Form();
        form.setFormid("SFC_OperationPlanning");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        log.info("Vue3日志分录数据" + jaData.toString());
        return jaData;
    }

    public Vue3ResponseData<String> SetOperStatusData(SetOperStatusDate operStatusDate) {
        String operationNumber = operStatusDate.getOperationNumber();
        String operPkId = operStatusDate.getOperPkId();
        String operDetailId = operStatusDate.getOperDetailId();
        log.info("金蝶参数——————设置工序状态接口" + operationNumber+"----"+operPkId+"----"+operDetailId);
// 创建对象
        OperDetail operDetail = new OperDetail(operPkId, operDetailId);
        ArrayList<OperDetail> operDetails = new ArrayList<>();
        operDetails.add(operDetail);
        Parameter parameter = new Parameter(operationNumber, operDetails);
        Vue3ResponseData<String> stringVue3ResponseData = new Vue3ResponseData<>();

        try{
        String SetOperStatusResult = kingdeeApi.SetOperStatus(parameter);
        JSONObject jsonObject = JSON.parseObject(SetOperStatusResult);

        if (jsonObject.getString("IsSuccess").equals("true")) {
            stringVue3ResponseData.setCode(0);
            stringVue3ResponseData.setData("true");
            stringVue3ResponseData.setMessage(jsonObject.getString("Message"));

        } else {
            stringVue3ResponseData.setCode(404);
            stringVue3ResponseData.setData("false");
            stringVue3ResponseData.setMessage(jsonObject.getString("Message"));
        }
        // 使用 FastJSON 将对象转换为 JSONObject
//        JSONObject vue3Result = (JSONObject) JSON.toJSON(stringVue3ResponseData);

        }catch (Exception e){
            stringVue3ResponseData.setCode(404);
            stringVue3ResponseData.setData("false");
            stringVue3ResponseData.setMessage(e.toString());
        }
        return stringVue3ResponseData;
    }
    public Vue3ResponseData<String> AutomaticReportOCR(JSONObject ocrDate) {

        Vue3ResponseData<String> stringVue3ResponseData = new Vue3ResponseData<>();
//        String selectedGX = ocrDate.get("selectedGX").toString();
//        List<String> operators = (List<String>) ocrDate.get("operators");
//        Integer speed = ocrDate.get("speed") == null || ocrDate.get("speed").toString().isEmpty() ? null : Integer.parseInt(ocrDate.get("speed").toString());
//        Integer tension = ocrDate.get("tension") == null || ocrDate.get("tension").toString().isEmpty() ? null : Integer.parseInt(ocrDate.get("tension").toString());
//        Integer wind = ocrDate.get("wind") == null || ocrDate.get("wind").toString().isEmpty() ? null : Integer.parseInt(ocrDate.get("wind").toString());
//        Integer steamDuration = Integer.parseInt(ocrDate.get("steamDuration").toString());
//        String code = ocrDate.get("code").toString();
//        String isCloth = ocrDate.get("isCloth").toString();
//        String selectedMachine = ocrDate.get("selectedMachine").toString();
//        String processPlanNostr = ocrDate.get("processPlanNostr").toString();

        String apiResult = kingdeeApi.AutomaticReportAPI( ocrDate);
        JSONObject jsonObject = JSON.parseObject(apiResult);
        stringVue3ResponseData.setCode(jsonObject.getInteger("code"));
        stringVue3ResponseData.setData(jsonObject.getString("data"));
        stringVue3ResponseData.setMessage(jsonObject.getString("message"));
        return stringVue3ResponseData;
    }
    public Vue3ResponseData<String> SetIsneedfinish(String entryid,String userName,Boolean isneed) {
        Vue3ResponseData<String> stringVue3ResponseData = new Vue3ResponseData<>();
        ExecuteBillQuery executeBillQuery = new ExecuteBillQuery();
        executeBillQuery.setFormId("SUWI_YSCSCZ");
        executeBillQuery.setFieldKeys("F_value");//
        executeBillQuery.setFilterString("FNumber ='HDUSER'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(0);
        Form form = new Form();
        form.setFormid("SUWI_YSCSCZ");
        form.setData(executeBillQuery);
        try{
            String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);
            JSONArray jaData = JSON.parseArray(barCodeJson);
            if(jaData.size()>0){
                String userStr = jaData.getString(0);

                boolean contains = userStr.contains(userName);//有权限
                log.info("用户权限userStr："+userStr+"---"+contains);
                if (!contains) {
                    stringVue3ResponseData.setCode(480);
                    stringVue3ResponseData.setData("false");
                    stringVue3ResponseData.setMessage("用户无权限");
                    return stringVue3ResponseData;
                }

            }else{
                stringVue3ResponseData.setCode(481);
                stringVue3ResponseData.setData("false");
                stringVue3ResponseData.setMessage("用户无权限");
                return stringVue3ResponseData;
            }
            String IsneedfinishJson = kingdeeApi.SetIsneedfinish(entryid,isneed);
            JSONObject jsonObject = JSON.parseObject(IsneedfinishJson);

            if (jsonObject.getLong("code")==0){
                stringVue3ResponseData.setCode(0);
                stringVue3ResponseData.setData(jsonObject.getString("data"));
                stringVue3ResponseData.setMessage(jsonObject.getString("message"));

            } else {
                stringVue3ResponseData.setCode(404);
                stringVue3ResponseData.setData("false");
                stringVue3ResponseData.setMessage(jsonObject.getString("message"));
            }
            // 使用 FastJSON 将对象转换为 JSONObject
    //        JSONObject vue3Result = (JSONObject) JSON.toJSON(stringVue3ResponseData);

    }catch (Exception e){
        stringVue3ResponseData.setCode(404);
        stringVue3ResponseData.setData("false");
        stringVue3ResponseData.setMessage(e.toString());
    }
        return stringVue3ResponseData;
    }



    //查询前道重复数据
    public JSONArray selectQDisexist(String GXno) {
        ExecuteBillQuery executeBillQuery=new ExecuteBillQuery();
        executeBillQuery.setFormId("VPRD_frontData");
        executeBillQuery.setFieldKeys("FID");
        executeBillQuery.setFilterString("F_GXno='"+GXno+"' AND F_status='A'");
        executeBillQuery.setOrderString("");
        executeBillQuery.setTopRowCount(0);
        executeBillQuery.setStartRow(0);
        executeBillQuery.setLimit(1000);
        Form form =new Form();
        form.setFormid("VPRD_frontData");
        form.setData(executeBillQuery);
        String barCodeJson = kingdeeApi.kingdeeExecuteBillQuery(form);
        JSONArray jaData = JSON.parseArray(barCodeJson);
        return jaData;
    }
}
