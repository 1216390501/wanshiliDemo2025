package com.chenmasoft.kingdeetofeishu.dao.entity.OperEntity;
import com.alibaba.fastjson.annotation.JSONField;
import com.baomidou.mybatisplus.annotation.TableField;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OperDetail {
    @JSONField(name = "OperPkId" ,ordinal = 0)
    private String operPkId;
    @JSONField(name = "OperDetailId",ordinal = 1)
    private String operDetailId;
}
