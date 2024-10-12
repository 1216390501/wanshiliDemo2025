package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

/**
 * @author Anker
 * @date 2024年09月26日 11:05
 * @Description：
 */
@NoArgsConstructor
@Data
public class QdModel {
    /**
     * Fdate
     */
    @JSONField(name = "Fdate",ordinal = 0)
    private String date;
    /**
     * F_speed
     */
    @JSONField(name = "F_speed",ordinal = 1)
    private BigDecimal speed;
    /**
     * F_status状态
     */
    @JSONField(name = "F_status",ordinal = 2)
    private String status;
    /**
     * F_shape 上浆形式
     */
    @JSONField(name = "F_shape",ordinal = 3)
    private String F_shape ;
    /**
     * F_kind 上浆类型
     */
    @JSONField(name = "F_kind",ordinal = 4)
    private String kind;

    @JSONField(name = "F_KindBase",ordinal = 4)
    private HashMap kindBase;
    /**
     * F_Grade 等级
     */
    @JSONField(name = "F_Grade",ordinal = 5)
    private String grade;

    /*设备*/
    @JSONField(name = "F_Machine",ordinal = 8)
    private HashMap Machine;

    //工序
    @JSONField(name = "F_Process",ordinal = 9)
    private String Process;

    //生产订单号
    @JSONField(name = "F_SCDDno",ordinal = 10)
    private String proNo;

    //工序计划号
    @JSONField(name = "F_GXno",ordinal = 11)
    private String gxNo;

    //F_srcentryfid
    @JSONField(name = "F_srcentryfid",ordinal = 12)
    private String srcentryfid;

    //fid
    @JSONField(name = "F_srcfid",ordinal = 13)
    private String srcfid;

    @JSONField(name = "F_Oper",ordinal = 15)
    private List<HashMap<String, String>> Oper;


}
