package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

/**
 * @author Anker
 * @date 2024年09月12日 14:23
 * @Description：
 */
@NoArgsConstructor
@Data
public class HdModel {
    /**
     * Fdate
     */
    @JSONField(name = "Fdate",ordinal = 0)
    private Date date;
    /**
     * F_speed
     */
    @JSONField(name = "F_speed",ordinal = 1)
    private BigDecimal speed;
    /**
     * F_iscloth
     */
    @JSONField(name = "F_iscloth",ordinal = 2)
    private boolean iscloth;
    /**
     * F_tension
     */
    @JSONField(name = "F_tension",ordinal = 3)
    private BigDecimal       tension;
    /**
     * F_wind
     */
    @JSONField(name = "F_wind",ordinal = 4)
    private BigDecimal wind;
    /**
     * F_steamDuration
     */
    @JSONField(name = "F_steamDuration",ordinal = 5)
    private BigDecimal steamDuration;

    @JSONField(name = "F_Code",ordinal = 6)
    private String Code;

    @JSONField(name = "F_Process",ordinal = 7)
    private String Process;

    @JSONField(name = "F_Machine",ordinal = 8)
    private HashMap Machine;

    @JSONField(name = "F_Oper",ordinal = 9)
    private List<HashMap<String, String>> Oper;

    @JSONField(name = "F_DB",ordinal = 10)
    private String F_DB;
}
