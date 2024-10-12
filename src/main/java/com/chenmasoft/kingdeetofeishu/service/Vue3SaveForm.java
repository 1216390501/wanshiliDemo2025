package com.chenmasoft.kingdeetofeishu.service;

import com.alibaba.druid.support.json.JSONUtils;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.dao.entity.ApiResponse;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.DataEntity;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Form;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.HdModel;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.QdModel;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

/**
 * @author Anker
 * @date 2024年09月10日 16:26
 * @Description：
 */
@Service
@Slf4j
public class Vue3SaveForm {
    @Autowired
    private KingdeeApi kingdeeApi;
    @Autowired
    private KingdeeFormSaveSoso kingdeeFormSaveSoso;

    public ApiResponse SaveHdServer(JSONObject hdParam) {
        String code = hdParam.get("code").toString();//工艺代码
        String selectedGX = hdParam.get("selectedGX").toString();//工序名称ABC
        Boolean isCloth = (Boolean)hdParam.get("isCloth");//是否坯布
        JSONArray operators = hdParam.getJSONArray("operators");//操作工number
        String speed = hdParam.get("speed").toString();//速度
        String selectedMachine = hdParam.get("selectedMachine").toString();//设备
        String steamDuration = hdParam.get("steamDuration").toString();//蒸化时长
        String tension = hdParam.get("tension").toString();//张力
        String wind = hdParam.get("wind").toString();//风力
        Date date = new Date();

        Form form=new Form();
        DataEntity dataEntity = new DataEntity();
        form.setFormid("VPRD_followingProcess");

        HdModel hdModel = new HdModel();
        dataEntity.setModel(hdModel);
        form.setData(dataEntity);
        hdModel.setMachine(new HashMap<String, String>() {{
            put("FNumber", selectedMachine);
        }});//设备
        ArrayList<HashMap<String, String>> operMaps = new ArrayList<>();
        for (int i = 0; i < operators.size(); i++) {
            String operNumber = operators.getString(i);
            operMaps.add(new HashMap<String, String>() {{
                put("FNumber", operNumber);
            }});
        }//操作工
        hdModel.setOper(operMaps);
        hdModel.setProcess(selectedGX);
        switch (selectedGX){
            case "A"://

                hdModel.setSteamDuration(this.toBigDecimal(steamDuration, new BigDecimal(0)));
                hdModel.setIscloth(isCloth);
                break;
            case "B":
                hdModel.setCode(code);
                hdModel.setTension(this.toBigDecimal(tension, new BigDecimal(0)));
                hdModel.setSpeed(new BigDecimal(speed));
                break;
            case "C":
                hdModel.setSpeed(this.toBigDecimal(speed, new BigDecimal(0)));
                hdModel.setWind(new BigDecimal(wind));
                break;
            default:
                break;
        }
        log.info("hdModel:{}",hdModel);

        JSONObject resultSaveJson = kingdeeApi.kingdeeSave(form);
        JSONObject jsonObject = resultSaveJson.getJSONObject("Result").getJSONObject("ResponseStatus");
        ApiResponse apiResponse = new ApiResponse();
        if (jsonObject.getBoolean("IsSuccess")) {
            log.info("后道数据" + form.toString() + "保存成功");
            apiResponse.setCode(0);
            apiResponse.setData(jsonObject);
            apiResponse.setMessage("成功");
        } else {
            JSONArray jsonArray = jsonObject.getJSONArray("Errors");
            log.error("后道数据" + form.toString() + "保存失败" + jsonArray.toJSONString());
            apiResponse.setCode(404);
            apiResponse.setData(jsonObject);
            apiResponse.setMessage("保存数据失败");
        }
        return apiResponse;
    }
    //前道数据
    public ApiResponse SaveQdServer(JSONObject hdParam) {
        String json = JSONUtils.toJSONString(hdParam);
        log.info("前道接口json："+json);
        String selectedGX = hdParam.get("selectedGX").toString();//工序名称ABCD
        String selectedMachine = hdParam.get("selectedMachine").toString();//设备
        JSONArray operators = hdParam.getJSONArray("operators");//操作工number

        String grade = hdParam.get("grade").toString();//等级
        String speed = hdParam.get("speed").toString();//速度
        String shape = hdParam.get("shape").toString();//上浆形式
            String kind = hdParam.get("kind").toString();//上浆种类
        String status = hdParam.get("status").toString();//状态
        String orderCode = hdParam.get("orderCode").toString();//生产订单号
        String processPlanNo = hdParam.get("processPlanNo").toString();//工序计划号

        String detailId = hdParam.get("detailId").toString();//detailId
        String fId = hdParam.get("fId").toString();//fId


        Date date = new Date();
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
        String dateString = sdf.format(date);
        Form form=new Form();
        DataEntity dataEntity = new DataEntity();
        form.setFormid("VPRD_frontData");

        QdModel qdModel = new QdModel();
        dataEntity.setModel(qdModel);
        form.setData(dataEntity);
        qdModel.setMachine(new HashMap<String, String>() {{
            put("FNumber", selectedMachine);
        }});//设备
        ArrayList<HashMap<String, String>> operMaps = new ArrayList<>();
        for (int i = 0; i < operators.size(); i++) {
            String operNumber = operators.getString(i);
            operMaps.add(new HashMap<String, String>() {{
                put("FNumber", operNumber);
            }});
        }
        qdModel.setOper(operMaps);//操作工
        qdModel.setProcess(selectedGX);//工序
        qdModel.setGrade(grade);//等级
        qdModel.setSpeed(this.toBigDecimal(speed, new BigDecimal(0)));//速度
        qdModel.setF_shape(shape);
        qdModel.setKind(kind);
        qdModel.setKindBase(new HashMap<String, String>() {{
            put("FNumber", kind);
        }});
        qdModel.setStatus(status);
        qdModel.setSrcfid(fId);
        qdModel.setProNo(orderCode);
        qdModel.setGxNo(processPlanNo);
        qdModel.setSrcentryfid(detailId);
        qdModel.setDate(dateString);
        JSONObject resultSaveJson = kingdeeApi.kingdeeSave(form);
        JSONObject jsonObject = resultSaveJson.getJSONObject("Result").getJSONObject("ResponseStatus");
        ApiResponse apiResponse = new ApiResponse();
        if (jsonObject.getBoolean("IsSuccess")) {
            log.info("前道数据" + form.toString() + "保存成功");
            apiResponse.setCode(0);
            apiResponse.setData(jsonObject);
            apiResponse.setMessage("成功");
        } else {
            JSONArray jsonArray = jsonObject.getJSONArray("Errors");
            log.error("前道数据" + form.toString() + "保存失败" + jsonArray.toJSONString());
            apiResponse.setCode(404);
            apiResponse.setData(jsonObject);
            apiResponse.setMessage("保存数据失败");
        }
        return apiResponse;
    }



    /**
     * 将字符串安全地转换为BigDecimal。
     * 如果字符串为空或无法转换，则返回默认值。
     *
     * @param value       要转换的字符串
     * @param defaultValue 转换失败时使用的默认值
     * @return 转换后的BigDecimal值或默认值
     */
    public static BigDecimal toBigDecimal(String value, BigDecimal defaultValue) {
        if (value == null || value.trim().isEmpty()) {
            return defaultValue;
        } else {
            try {
                return new BigDecimal(value);
            } catch (NumberFormatException e) {
                return defaultValue;
            }
        }
    }

}
