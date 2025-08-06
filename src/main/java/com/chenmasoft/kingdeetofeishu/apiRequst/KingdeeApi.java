package com.chenmasoft.kingdeetofeishu.apiRequst;

import cn.hutool.http.HttpRequest;
import cn.hutool.http.HttpResponse;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.chenmasoft.kingdeetofeishu.dao.entity.OperEntity.Parameter;
import com.chenmasoft.kingdeetofeishu.pojo.formPojo.Form;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;

import org.springframework.stereotype.Component;

import java.net.HttpCookie;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@Component
public class KingdeeApi {
    @Value("${kingdee.acctId}")
    private String acctId;
    @Value("${kingdee.username}")
    private String username;
    @Value("${kingdee.password}")
    private String password;
    @Value("${kingdee.lcid}")
    private String lcid;
    @Value("${kingdee.serverurl}")
    private String serverurl;

//
//    @Autowired
//    private RedisTemplate<String, Object> redisTemplate;
//登录 ，十分钟登陆一次
    public String login() {
        Date dNow = new Date( );


        if (Cookie.getCookStr()==null||Cookie.getNowDate()==null|| dNow.getTime()-  Cookie.getNowDate().getTime()>1000000)
        {
            loginWait();
        }

        return   Cookie.getCookStr();
    }

    public  void loginWait(){
//        String name3 = getPasswordByName("name");
//        String password3 = getPasswordByName("password");

        HashMap<String, Object> loginMsg = new HashMap<>();
        loginMsg.put("acctId", acctId);
        loginMsg.put("username", username);
        loginMsg.put("password", password);
        loginMsg.put("lcid", lcid);

        String loginStr=JSON.toJSONString(loginMsg);

        HttpResponse result2=null;
        try{
            result2 = HttpRequest.post(serverurl + "Kingdee.BOS.WebApi.ServicesStub.AuthService.ValidateUser.common.kdsvc")
                    .body(loginStr).execute();}
        catch (Exception e) {
            log.info("金蝶登录接口出现异常："+e.toString()+e.getMessage());

        }


        log.info("金蝶登录接口返回得cookie全"+result2.getCookies().toString());

        JSONObject jsonObject= JSON.parseObject(result2.body());

        if (jsonObject.getLong("LoginResultType")==1){
            log.info("登录成功");
//            String cookieStr = result2.getCookies().get(0).toString() + ";" + result2.getCookies().get(1).toString();
            String cookieStr = result2.getCookies().get(1).toString();
            Cookie.setCookStr(null);
            Cookie.setCookStr(cookieStr);
            log.info("金蝶登录接口返回得cookie"+cookieStr);
            Cookie.setNowDate(new Date());
        }else{
            log.error("登录失败");

        }
    }


    public  HashMap<String, String> loginResult(String username2,String password2){
        HashMap<String, Object> loginMsg = new HashMap<>();
        loginMsg.put("acctId", acctId);
        loginMsg.put("username", username2);
        loginMsg.put("password", password2);
        loginMsg.put("lcid", lcid);

        String loginStr=JSON.toJSONString(loginMsg);
        HashMap<String, String> mp = new HashMap<>();
        HttpResponse result2=null;
        try{
            result2 = HttpRequest.post(serverurl + "Kingdee.BOS.WebApi.ServicesStub.AuthService.ValidateUser.common.kdsvc")
                    .body(loginStr).execute();}
        catch (Exception e) {
            log.info("金蝶登录接口出现异常："+e.toString()+e.getMessage());
            mp.put("error", "金蝶登录接口出现异常");
            return mp;
        }

        JSONObject jsonObject= JSON.parseObject(result2.body());

        if (jsonObject.getLong("LoginResultType")==1){
            Map<String, List<String>> headers = result2.headers();
            List<String> strings = headers.get("Set-Cookie");
            String KDSVCSessionId = strings.get(1);
            JSONObject context = (JSONObject)jsonObject.get("Context");
            String userName = context.get("UserName").toString();
//            HashMap<String, String> mp = new HashMap<>();
            mp.put("error", "0");
            mp.put("userName", userName);
            mp.put("KDSVCSessionId", KDSVCSessionId);
//            saveUserInfo("name",username2);
//            saveUserInfo("password",password2);
            return mp;
        }else{
            mp.put("error", "登录密码错误");
            return mp;
        }
    }

    //金蝶保存接口
    public JSONObject kingdeeSave(Form form){
        login();


        String formStr=JSON.toJSONString(form);
        log.info("保存接口json："+formStr);
        HttpResponse formSave = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Save.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        JSONObject formSavejsonObject = JSON.parseObject(formSave.body());


        return formSavejsonObject;

    }

    public JSONObject kingdeeSubmitJO(Form form){
        login();
        log.info("金蝶提交接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        log.info("金蝶保存接口提交的请求json: "+formStr);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Submit.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口提交的响应json: "+form1Save.body());
        JSONObject formSubmitJsonObject = JSON.parseObject(form1Save.body());
        return formSubmitJsonObject;
    }

    public JSONObject kingdeeAuditJO(Form form){
        login();
        log.info("金蝶提交接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        log.info("金蝶保存接口审核的请求json: "+formStr);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Audit.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口审核的响应json: "+form1Save.body());
        JSONObject formSubmitJsonObject = JSON.parseObject(form1Save.body());
        return formSubmitJsonObject;
    }

    //金蝶暂存接口
    public String kingdeeDraft(Form form){
        login();
        log.info("金蝶暂存接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Draft.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口暂存的响应json: "+form1Save.body());
        return form1Save.body();


    }
    //金蝶提交接口
    public String kingdeeSubmit(Form form){
        login();
        log.info("金蝶提交接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Submit.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口提交的响应json: "+form1Save.body());
        return form1Save.body();


    }
    //金蝶审核接口Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Audit.common.kdsvc
    public String kingdeeAudit(Form form){
        login();
        log.info("金蝶审核接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        log.info("条码审核from" + formStr + "审核成功");
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Audit.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口审核的响应json: "+form1Save.body());
        return form1Save.body();
    }
    public String kingdeeUnAudit(Form form){
        login();
        log.info("金蝶反审核接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.UnAudit.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口反审核的响应json: "+form1Save.body());
        return form1Save.body();
    }
    public String kingdeeDelete(Form form){
        login();
        log.info("金蝶删除接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        log.info("金蝶删除接口form:"+formStr);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Delete.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口删除的响应json: "+form1Save.body());
        return form1Save.body();
    }
    //金蝶下推接口
    public String kingdeePush(Form form){
        login();
        log.info("金蝶下推接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Push.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶保存接口下推的响应json: "+form1Save.body());
        return form1Save.body();


    }
    //金蝶单据查询接口
    public String kingdeeExecuteBillQuery(Form form){
        login();
        log.info("金蝶单据查询接口开始工作。。。。。。。。");
        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.ExecuteBillQuery.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶单据查询的响应json: "+form1Save.body());
        return form1Save.body();


    }
    //Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Allocate.common.kdsvc
    //分配接口
    public String kingdeeDiyAPI(JSONObject form){
        login();
        log.info("金蝶分配接口开始工作。。。。。。。。");

        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.ExecuteService,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

//        log.info("金蝶自定义接口的响应json: "+form1Save.body());
        return form1Save.body();


    }

    //Kingdee.BOS.WebApi.ServicesStub.DynamicFormService.Allocate.common.kdsvc
      //分配接口
    public String kingdeeDHAPI(JSONObject form){
        login();
        log.info("金蝶分配接口开始工作。。。。。。。。");

        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.GetHDData,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

//        log.info("金蝶自定义接口的响应json: "+form1Save.body());
        return form1Save.body();
    }
    public String kingdeeDiyAPI2(JSONObject form){
        login();
        log.info("金蝶分配接口开始工作。。。。。。。。");

        String formStr=JSON.toJSONString(form);
        HttpResponse form1Save = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.GetData,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

//        log.info("金蝶自定义接口的响应json: "+form1Save.body());
        return form1Save.body();
    }
    public String SetOperStatus(Parameter parameter){
        login();
        log.info("金蝶分配接口开始工作。。。。。。。。");
        // 创建一个包含 "parameter" 键的 JSON 对象
        JSONObject outerJson = new JSONObject();
        outerJson.put("parameter", parameter);
        String formStr=JSON.toJSONString(outerJson);
        log.info("金蝶自定义接口的请求json——————设置工序状态接口: "+formStr);
        HttpResponse form1Save = HttpRequest.post(serverurl+"Kingdee.K3.MFG.WebApi.ServicesStub.OptPlanOptPlanDetailApiService.SetOperStatusById,Kingdee.K3.MFG.WebApi.ServicesStub.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();

        log.info("金蝶自定义接口的响应json: "+form1Save.body());
        return form1Save.body();
    }
    public String AutomaticReportAPI(JSONObject ocrDate){
        login();

        // 创建 JSON object
        JSONObject jsonObject = new JSONObject();

        // 创建并填充 parameters 数组
        jsonObject.put("data", ocrDate);

        String formStr=JSON.toJSONString(jsonObject);

        log.info("金蝶自定义接口的请求json——————自动汇报OCR_JSON: "+formStr);
        log.info("金蝶自定义url: "+serverurl+"GetSchedulDate.WebApi.DemoWebApiService.AutoReport,GetSchedulDate.WebApi.common.kdsvc");
        HttpResponse formResponse = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.AutoReport,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();
        log.info("金蝶自定义接口的请求json——————自动汇报formResponse.body: "+formResponse.body());
        return formResponse.body();

    }

    public String SetIsneedfinish(String entryId,Boolean isneed){
        login();
        JSONObject Json = new JSONObject();
        Json.put("entryId", entryId);
        Json.put("isneed", isneed);
        String formStr=JSON.toJSONString(Json);

        log.info("金蝶自定义接口的请求json——————金蝶反写JSON: "+formStr);
        HttpResponse formResponse = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.setIsneedfinish,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();
        log.info("金蝶反写回传json: "+formResponse.body());
        return formResponse.body();

    }
    public String SetHDfinish(String entryId){//设置后道完工
        login();
        JSONObject Json = new JSONObject();
        Json.put("entryId", entryId);
        String formStr=JSON.toJSONString(Json);
        HttpResponse formResponse = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.SetHDfinish,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();
        log.info("金蝶反写回传json: "+formResponse.body());
        return formResponse.body();

    }
    public String updateSjseq(String entryId,String sjseq){//上道修改排序序号
        login();
        JSONObject Json = new JSONObject();
        Json.put("entryId", entryId);
        Json.put("sjseq", sjseq);
        String formStr=JSON.toJSONString(Json);
        log.info("金蝶反写回传formStr: "+formStr);

        HttpResponse formResponse = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.UpdateSjseq,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();
        return formResponse.body();

    }
    public String SetKGstatus(String entryId,String isneed){
        login();
        JSONObject Json = new JSONObject();
        Json.put("entryId", entryId);
        Json.put("needkg", isneed);
        String formStr=JSON.toJSONString(Json);
        HttpResponse formResponse = HttpRequest.post(serverurl+"GetSchedulDate.WebApi.DemoWebApiService.SetKGstatus,GetSchedulDate.WebApi.common.kdsvc")
                .cookie(Cookie.getCookStr()).body(formStr).execute();
        log.info("金蝶反写回传json: "+formResponse.body());
        return formResponse.body();

    }
}





