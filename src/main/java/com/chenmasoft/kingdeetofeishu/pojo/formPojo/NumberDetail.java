package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * @ClassName NumberDetail
 * @Author ：zsj
 * @Date ：26/10/2023 10:24 am
 * @Description：
 */
@NoArgsConstructor
@Data
@AllArgsConstructor
public class NumberDetail {
    @JSONField(name = "FNUMBER")
    private String FNUMBER;
}