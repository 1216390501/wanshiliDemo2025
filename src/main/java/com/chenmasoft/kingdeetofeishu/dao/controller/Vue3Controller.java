package com.chenmasoft.kingdeetofeishu.dao.controller;

import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckList;
import com.chenmasoft.kingdeetofeishu.dao.entity.SetOperStatusDate;
import com.chenmasoft.kingdeetofeishu.dao.entity.UserDate;
import com.chenmasoft.kingdeetofeishu.dao.entity.Vue3ResponseData;
import com.chenmasoft.kingdeetofeishu.service.SelectForm2;
import com.chenmasoft.kingdeetofeishu.service.Vue3SelectForm;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;

@RestController
@RequestMapping("api/v1")
public class Vue3Controller {
    @Autowired
    private Vue3SelectForm SelectForm;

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
    @GetMapping("form/getentry")
    public JSONObject getentry(@RequestParam(required = false) String equit,
                               @RequestParam String ddlx,
                               @RequestParam String sccj,
                               @RequestParam String pcgx
    ) {//表示该参数是可选
        JSONObject jsonNode = SelectForm.selectEntry(equit,ddlx,sccj,pcgx);
        return jsonNode;
    }

    @PostMapping("Oper/Status")
    public JSONObject Status(@RequestBody SetOperStatusDate SetOperStatusData) {
        Vue3ResponseData stringVue3ResponseData = SelectForm.SetOperStatusData(SetOperStatusData);
        return (JSONObject) JSON.toJSON(stringVue3ResponseData);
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
