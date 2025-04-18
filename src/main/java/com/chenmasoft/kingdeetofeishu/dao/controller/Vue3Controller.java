package com.chenmasoft.kingdeetofeishu.dao.controller;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.dao.entity.*;
import com.chenmasoft.kingdeetofeishu.service.SelectForm2;
import com.chenmasoft.kingdeetofeishu.service.Vue3SelectForm;
import com.chenmasoft.kingdeetofeishu.service.Vue3SaveForm;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;

@RestController
@RequestMapping("api/v1")
public class Vue3Controller {
    @Autowired
    private Vue3SelectForm SelectForm;
    @Autowired
    private Vue3SaveForm Vue3SaveForm;

    @Autowired
    private KingdeeApi kingdeeApi;

    private String userName;
    @GetMapping("login/code")
    public JSONObject getCode() {

        JSONObject jsonNode = new JSONObject();

        // 设置 JSON 对象的属性
        jsonNode.put("code", 0);
        jsonNode.put("data", "http://dummyimage.com/100x40/dcdfe6/000000.png&text=V3Admin");
        jsonNode.put("message", "获取验证码成功");
        return jsonNode;
    }
    @PostMapping("test")
    public JSONObject getCode2(@RequestBody JSONObject jo) {
        System.out.println(jo.toJSONString());
        String challenge = jo.get("challenge").toString();
        JSONObject jsonObject = new JSONObject();
        jsonObject.put("challenge", challenge);
        String s = jo.toJSONString();
        return jsonObject;
    }
    @GetMapping("users/info")
    public JSONObject getInfo() {
        JSONObject jsonNode = new JSONObject();
        JSONObject data = new JSONObject();
        data.put("username", userName);
        data.put("roles", new String[]{"admin"});
        jsonNode.put("code", 0);
        jsonNode.put("data", data);
        jsonNode.put("message", "获取用户详情成功");

        return jsonNode;
    }
    @PostMapping("users/login")
    public JSONObject loginUser(@RequestBody UserDate userdata) {
        String username = userdata.getUsername();
        String password = userdata.getPassword();
//        String code = userdata.getCode();
//        String login = kingdeeApi.login();
        JSONObject jsonNode = new JSONObject();

        HashMap<String, String> mp = kingdeeApi.loginResult(username,password);
        if (mp.get("error").equals("0")){
            String kdsvcSessionId = mp.get("KDSVCSessionId");
            userName = mp.get("userName");


            JSONObject data = new JSONObject();
            data.put("token", kdsvcSessionId);
            jsonNode.put("code", 0);
            jsonNode.put("data", data);
            jsonNode.put("message", userName+"登录成功");
        }else{
            jsonNode.put("code", 404);
            jsonNode.put("data", mp.get("error"));
            jsonNode.put("message", mp.get("error"));
        }
        return jsonNode;
    }
    @GetMapping("form/getequit")
    public JSONObject getequit() {
        JSONObject JSONObject = SelectForm.selectEquit();
        return JSONObject;
    }
    /*
    *获取操作工
    *  */
    @GetMapping("form/getoper")
    public JSONObject getoper() {
        JSONObject JSONObject = SelectForm.selectOper();
        return JSONObject;
    }
    /*获取车间*/
    @GetMapping("form/workshop")
    public JSONObject getworkshop() {
        JSONObject JSONObject = SelectForm.selectEquit();
        return JSONObject;
    }

    /*上浆种类*/
    @GetMapping("form/sjtype")
    public JSONObject getsjtype() {
        JSONObject JSONObject = SelectForm.selectSjtype();
        return JSONObject;
    }

    @GetMapping("form/getentry")
    public JSONObject getentry(@RequestParam(required = false) String equit,
                               @RequestParam String ddlx,
                               @RequestParam String sccj,
                               @RequestParam String pcgx
    ) {//表示该参数是可选
        JSONObject jsonNode = SelectForm.selectEntry(equit,ddlx,sccj,pcgx);
        return jsonNode;
    }


    @GetMapping("form/getentry2")
    public JSONObject getentry2(@RequestParam(required = false) String equit,
                               @RequestParam String ddlx,
                               @RequestParam String sccj,
                               @RequestParam String pcgx
    ) {//表示该参数是可选
        JSONObject jsonNode = SelectForm.selectEntry2(equit,ddlx,sccj,pcgx);
        return jsonNode;
    }

    @PostMapping("Oper/Status")
    public JSONObject Status(@RequestBody SetOperStatusDate SetOperStatusData) {
        Vue3ResponseData stringVue3ResponseData = SelectForm.SetOperStatusData(SetOperStatusData);
        return (JSONObject) JSON.toJSON(stringVue3ResponseData);
    }
    /*OCR自动汇报*/
    @PostMapping("Oper/AutomaticReportOCR")
    public Vue3ResponseData autoReportOCR(@RequestBody JSONObject ocrDate) {
        Vue3ResponseData stringVue3ResponseData = SelectForm.AutomaticReportOCR(ocrDate);
        return stringVue3ResponseData;
    }
    @GetMapping("Oper/setIsneedfinish")
    public JSONObject Status(@RequestParam String entryid,@RequestParam String userName,@RequestParam Boolean isneed) {

        Vue3ResponseData stringVue3ResponseData = SelectForm.SetIsneedfinish(entryid,userName,isneed);
        return (JSONObject) JSON.toJSON(stringVue3ResponseData);
    }
    //后道
    @PostMapping("save/hdData")
    public ApiResponse SaveHD(@RequestBody JSONObject hdParam) {

        ApiResponse apiResponse = Vue3SaveForm.SaveHdServer(hdParam);
        return apiResponse;
    }
    //前道开工
    @PostMapping("save/qdData")
    public ApiResponse SaveQD(@RequestBody JSONObject qdParam) {

        ApiResponse apiResponse = Vue3SaveForm.SaveQdServer(qdParam);
        return apiResponse;
    }

    //前道完工
    @GetMapping("save/endqdData")
    public Vue3ResponseData EndqdData(@RequestParam String FDetailID,@RequestParam String processPlanNo) {

        Vue3ResponseData stringVue3ResponseData = Vue3SaveForm.EndqdData(FDetailID,processPlanNo);
        return stringVue3ResponseData;
    }

    //上道修改排序序号
    @GetMapping("save/updateSjseq")
    public Vue3ResponseData updateSjseq(@RequestParam String FDetailID,@RequestParam String sjseq) {

        Vue3ResponseData stringVue3ResponseData = Vue3SaveForm.updateSjseq(FDetailID,sjseq);
        return stringVue3ResponseData;
    }

    @PostMapping("form/wl")
    public JSONObject loginUser(@RequestBody JSONObject numberParam) {
        String numberParam1 = (String)numberParam.get("numberParam");
        JSONArray objects = SelectForm.selectDate(numberParam1);

        JSONObject jsonNode = new JSONObject();

        jsonNode.put("code", 0);
        jsonNode.put("data", objects);
        jsonNode.put("message", "成功");
        return jsonNode;
    }
}
